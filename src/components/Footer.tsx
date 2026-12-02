import Link from "next/link";
import { publishedAreas } from "@/content/areas";
import { specialties } from "@/content/services";
import { footerExtraLinks, navLinks, site } from "@/content/site";
import { Logo } from "./Logo";
import { Container } from "./ui";

export function Footer() {
  return (
    <footer className="bg-blue text-white/75">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          <div>
            <Logo inverse />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed">
              John and Irma Nelson help people buy, sell, and rent homes across San Antonio.
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              {site.brokerage.team} · {site.brokerage.name}
              {site.brokerage.firmLicense && ` · TX License #${site.brokerage.firmLicense}`}
              <br />
              {site.brokerage.agent}, {site.brokerage.agentTitle} ·{" "}
              <span className="whitespace-nowrap">TX License #{site.brokerage.license}</span>
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-sm font-medium text-white">Explore</h2>
            <ul className="mt-4 space-y-3 text-[15px]">
              {[...navLinks.filter((l) => "href" in l), ...footerExtraLinks].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white hover:underline underline-offset-4">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Who we help">
            <h2 className="text-sm font-medium text-white">Who we help</h2>
            <ul className="mt-4 space-y-3 text-[15px]">
              {specialties.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white hover:underline underline-offset-4">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-medium text-white">Contact</h2>
            <ul className="mt-4 space-y-3 text-[15px]">
              <li>
                <a href={site.contact.phoneHref} className="hover:text-white hover:underline underline-offset-4">
                  {site.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.contact.email}`} className="hover:text-white hover:underline underline-offset-4">
                  {site.contact.email}
                </a>
              </li>
              <li>
                <address className="not-italic leading-relaxed">
                  {site.contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
              <li>
                <span lang="es">Se habla español.</span> Irma serves clients in English and Spanish.
              </li>
            </ul>
          </div>
        </div>

        {publishedAreas.length > 0 && (
          <nav aria-label="Areas we serve" className="mt-14">
            <h2 className="text-sm font-medium text-white">Areas we serve</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
              {publishedAreas.map((a) => (
                <li key={a.slug}>
                  <Link href={`/areas/${a.slug}`} className="hover:text-white hover:underline underline-offset-4">
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="mt-14 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-white/60 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {site.brokerage.trecNotices.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${n.label} (opens in a new tab)`}
                  className="underline underline-offset-4 hover:text-white"
                >
                  {n.short}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
