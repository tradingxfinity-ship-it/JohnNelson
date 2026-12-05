import Link from "next/link";
import { IRMA_YEARS, Portrait } from "@/components/AboutTeam";
import { Icon } from "@/components/Sections";
import { Container } from "@/components/ui";
import { CONTACT_HREF, site } from "@/content/site";

const HELPS = [
  { es: "Comprar su primera casa", en: "Buying your first home", href: "/first-time-homebuyers" },
  { es: "Vender su casa", en: "Selling your home", href: "/sell" },
  { es: "Rentar una casa", en: "Renting a home", href: "/rent" },
];

const IRMA_SMS = site.contact.irmaPhoneHref.replace("tel:", "sms:");

/** Homepage callout: Spanish speakers can work with Irma directly. */
export function SpanishCallout() {
  return (
    <section className="pb-16 lg:pb-20" aria-labelledby="spanish-callout">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-cloud px-6 py-9 ring-1 ring-line sm:px-10 lg:px-14 lg:py-12">
          <div aria-hidden className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-blue/[0.04]" />
          <div className="grid gap-8 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-12">
            <div className="relative w-fit">
              <Portrait who="irma" size={128} className="ring-4 ring-white" />
              <span className="absolute -bottom-1 -right-1 rounded-full bg-red px-2.5 py-1 text-xs font-semibold tracking-wide text-white ring-4 ring-cloud">
                ES
              </span>
            </div>

            <div>
              <p className="mb-3 flex items-center gap-3 text-sm font-medium text-red">
                <span aria-hidden className="h-px w-8 bg-red" />
                <span lang="es">Se habla español</span>
              </p>
              <h2 id="spanish-callout" className="text-[1.75rem] font-medium leading-tight sm:text-3xl lg:text-[2.125rem]">
                Talk to Irma in Spanish.
              </h2>
              <p lang="es" className="mt-3 text-lg font-medium text-blue">
                ¿Prefiere hablar en español? Irma le atiende con gusto.
              </p>
              <p className="mt-3 max-w-xl text-base leading-relaxed">
                Irma is fluent in Spanish and has helped San Antonio families buy and sell homes for {IRMA_YEARS} years.
                Talk through every step, every question, and every document in the language you’re most comfortable with.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {HELPS.map((h) => (
                  <li key={h.href}>
                    <Link
                      href={h.href}
                      lang="es"
                      title={h.en}
                      className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 text-sm text-blue ring-1 ring-line transition-colors hover:ring-blue"
                    >
                      {h.es}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:w-72 lg:flex-col">
              <a
                href={site.contact.irmaPhoneHref}
                className="flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-blue px-5 text-[15px] font-medium text-white transition-colors hover:bg-blue/90"
              >
                <Icon name="phone" size={18} />
                <span>
                  <span lang="es">Llame a Irma</span> · {site.contact.irmaPhoneDisplay}
                </span>
              </a>
              <a
                href={IRMA_SMS}
                lang="es"
                className="flex min-h-12 items-center justify-center gap-2.5 rounded-full px-5 text-[15px] font-medium text-blue ring-1 ring-blue/30 bg-white transition-colors hover:ring-blue"
              >
                Envíele un mensaje de texto
              </a>
              <Link
                href={CONTACT_HREF}
                className="text-center text-sm text-slate underline underline-offset-4 hover:text-blue"
              >
                <span lang="es">O escríbanos</span> (choose Spanish on the form)
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
