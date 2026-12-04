#!/usr/bin/env node
/**
 * A stand-in for LERA MLS's RESO Web API, for testing the site's search before
 * we have real access. Local development only: it serves made-up sample
 * listings and is never deployed or used by the live site.
 *
 *   node scripts/mock-lera/server.mjs            # port 3200
 *   STRICT=1 node scripts/mock-lera/server.mjs   # reject text functions and nested $expand options, like stricter servers
 *
 * Then run the site with:
 *   LERA_RESO_URL=http://localhost:3200 LERA_RESO_TOKEN=test LERA_OFFICE_MLS_ID=GISR npm run dev -- -p 3101
 *
 * Supports the parts of OData the site uses: $filter (eq, ne, gt, ge, lt, le,
 * and, or, parentheses, contains, tolower), $orderby, $top, $skip, $count,
 * $select, and $expand=Media.
 */
import http from "node:http";
import { listings } from "./sample-data.mjs";

const PORT = Number(process.env.PORT ?? 3200);
const STRICT = process.env.STRICT === "1";
const TOKEN = process.env.MOCK_TOKEN ?? "test";

// ---------- $filter parser ----------

function tokenize(src) {
  const tokens = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) {
      i++;
    } else if (c === "(" || c === ")" || c === ",") {
      tokens.push({ t: c });
      i++;
    } else if (c === "'") {
      let s = "";
      i++;
      while (i < src.length) {
        if (src[i] === "'" && src[i + 1] === "'") {
          s += "'";
          i += 2;
        } else if (src[i] === "'") break;
        else s += src[i++];
      }
      i++;
      tokens.push({ t: "str", v: s });
    } else {
      const m = /^[A-Za-z0-9_.\-]+/.exec(src.slice(i));
      if (!m) throw new Error(`Unexpected character "${c}"`);
      const w = m[0];
      i += w.length;
      if (/^-?\d+(\.\d+)?$/.test(w)) tokens.push({ t: "num", v: Number(w) });
      else tokens.push({ t: "word", v: w });
    }
  }
  return tokens;
}

function parseFilter(src) {
  const tokens = tokenize(src);
  let pos = 0;
  const peek = () => tokens[pos];
  const next = () => tokens[pos++];
  const expect = (t) => {
    const tok = next();
    if (!tok || tok.t !== t) throw new Error(`Expected "${t}"`);
  };
  const OPS = ["eq", "ne", "gt", "ge", "lt", "le"];

  function value() {
    const tok = next();
    if (!tok) throw new Error("Unexpected end of filter");
    if (tok.t === "str" || tok.t === "num") return () => tok.v;
    if (tok.t === "word") {
      if (tok.v === "true") return () => true;
      if (tok.v === "false") return () => false;
      if (tok.v === "null") return () => null;
      if (peek()?.t === "(") {
        const fn = tok.v;
        if (STRICT && (fn === "tolower" || fn === "toupper" || fn === "contains")) throw new Error(`Function ${fn} is not supported`);
        expect("(");
        const args = [value()];
        while (peek()?.t === ",") {
          next();
          args.push(value());
        }
        expect(")");
        if (fn === "tolower") return (r) => String(args[0](r) ?? "").toLowerCase();
        if (fn === "toupper") return (r) => String(args[0](r) ?? "").toUpperCase();
        if (fn === "contains") return (r) => String(args[0](r) ?? "").includes(String(args[1](r)));
        throw new Error(`Unknown function ${fn}`);
      }
      const field = tok.v;
      return (r) => r[field];
    }
    throw new Error("Bad value");
  }

  function comparison() {
    if (peek()?.t === "(") {
      next();
      const e = orExpr();
      expect(")");
      return e;
    }
    const left = value();
    const op = peek();
    if (op?.t === "word" && OPS.includes(op.v)) {
      next();
      const right = value();
      return (r) => {
        const a = left(r);
        const b = right(r);
        switch (op.v) {
          case "eq":
            return a === b;
          case "ne":
            return a !== b;
          case "gt":
            return a != null && a > b;
          case "ge":
            return a != null && a >= b;
          case "lt":
            return a != null && a < b;
          case "le":
            return a != null && a <= b;
        }
      };
    }
    return (r) => Boolean(left(r));
  }

  function andExpr() {
    let e = comparison();
    while (peek()?.t === "word" && peek().v === "and") {
      next();
      const l = e;
      const rgt = comparison();
      e = (r) => l(r) && rgt(r);
    }
    return e;
  }

  function orExpr() {
    let e = andExpr();
    while (peek()?.t === "word" && peek().v === "or") {
      next();
      const l = e;
      const rgt = andExpr();
      e = (r) => l(r) || rgt(r);
    }
    return e;
  }

  const fn = orExpr();
  if (pos !== tokens.length) throw new Error("Unexpected text at end of filter");
  return fn;
}

// ---------- server ----------

function send(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

const requests = [];

http
  .createServer((req, res) => {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    if (url.pathname === "/_log") return send(res, 200, requests.slice(-50));
    if (req.headers.authorization !== `Bearer ${TOKEN}`) return send(res, 401, { error: { message: "Unauthorized" } });
    if (!/\/Property$/.test(url.pathname)) return send(res, 404, { error: { message: "Not found" } });

    const p = url.searchParams;
    requests.push(Object.fromEntries(p));
    try {
      let rows = listings.slice();
      if (p.get("$filter")) {
        const fn = parseFilter(p.get("$filter"));
        rows = rows.filter(fn);
      }
      const count = rows.length;
      const orderby = p.get("$orderby");
      if (orderby) {
        const [field, dir = "asc"] = orderby.trim().split(/\s+/);
        if (!(field in listings[0])) return send(res, 400, { error: { message: `Unknown $orderby field ${field}` } });
        rows.sort((a, b) => {
          const x = a[field];
          const y = b[field];
          if (x == null && y == null) return 0;
          if (x == null) return 1;
          if (y == null) return -1;
          return (x < y ? -1 : x > y ? 1 : 0) * (dir === "desc" ? -1 : 1);
        });
      }
      const skip = Number(p.get("$skip") ?? 0);
      const top = Math.min(Number(p.get("$top") ?? 200), 200);
      rows = rows.slice(skip, skip + top);

      const expand = p.get("$expand") ?? "";
      if (STRICT && /Media\(/.test(expand)) return send(res, 400, { error: { message: "Nested $expand options are not supported" } });
      const select = p.get("$select")?.split(",").map((s) => s.trim());
      const value = rows.map((r) => {
        const out = {};
        for (const [k, v] of Object.entries(r)) if (k !== "Media" && (!select || select.includes(k))) out[k] = v;
        if (/Media/.test(expand)) out.Media = r.Media;
        return out;
      });
      const body = { value };
      if (p.get("$count") === "true") body["@odata.count"] = count;
      send(res, 200, body);
    } catch (err) {
      send(res, 400, { error: { message: String(err.message ?? err) } });
    }
  })
  .listen(PORT, () => console.log(`Mock LERA RESO API on http://localhost:${PORT}${STRICT ? " (strict)" : ""}`));
