import type { ReactNode } from "react";
import type { SiteImage } from "@/content/site";
import { CONTACT_HREF } from "@/content/site";
import type { Topic } from "@/content/services";
import { Photo } from "./Photo";
import { ButtonLink, Container, Eyebrow, Section } from "./ui";

/** Intro for a service page: headline and text beside a photo, with the main actions. */
export function TopicHero({
  eyebrow,
  headline,
  children,
  image,
  imageAlt,
  caption,
  primary,
}: {
  eyebrow: string;
  headline: string;
  children: ReactNode;
  image: SiteImage;
  imageAlt: string;
  caption?: string;
  primary: { href: string; label: string };
}) {
  return (
    <section className="pb-16 pt-10 lg:pb-24 lg:pt-16">
      <Container className="grid items-center gap-10 lg:grid-cols-[6fr_5fr] lg:gap-16">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[3.75rem]">
            {headline}
          </h1>
          <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed">{children}</div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={primary.href}>{primary.label}</ButtonLink>
            <ButtonLink href={CONTACT_HREF} variant="secondary">
              Schedule a consultation
            </ButtonLink>
          </div>
        </div>
        <Photo
          image={image}
          fallbackAlt={imageAlt}
          caption={caption}
          shape="archRight"
          priority
          sizes="(min-width: 1248px) 520px, (min-width: 1024px) 42vw, 100vw"
          className="aspect-[4/3] w-full"
        />
      </Container>
    </section>
  );
}

/** A titled grid of short topics. */
export function TopicGrid({
  id,
  eyebrow,
  headline,
  intro,
  topics,
  className = "",
}: {
  id?: string;
  eyebrow: string;
  headline: string;
  intro?: string;
  topics: Topic[];
  className?: string;
}) {
  return (
    <Section id={id} className={className}>
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="text-[1.75rem] font-medium leading-tight sm:text-4xl">{headline}</h2>
          {intro && <p className="mt-4 leading-relaxed">{intro}</p>}
        </div>
        <ul
          className={`mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 ${
            topics.length % 3 === 0 ? "lg:grid-cols-3" : ""
          }`}
        >
          {topics.map((t) => (
            <li key={t.title} className="bg-white p-7">
              <h3 className="text-xl font-medium">{t.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{t.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/**
 * Numbered steps on an off-white band, drawn as a connected timeline: numbered
 * markers joined by a line (across on wide screens, down the side on phones),
 * each with its step on a white card. An optional action closes the section.
 */
export function TopicSteps({
  headline,
  steps,
  intro,
  cta,
}: {
  headline: string;
  steps: Topic[];
  intro?: string;
  cta?: { href: string; label: string; note?: ReactNode };
}) {
  return (
    <Section className="bg-cloud">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>Step by step</Eyebrow>
          <h2 className="text-[1.75rem] font-medium leading-tight sm:text-4xl">{headline}</h2>
          {intro && <p className="mt-4 leading-relaxed">{intro}</p>}
        </div>
        <ol className="relative mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
          {steps.map((step, i) => (
            <li key={step.title} className="relative grid grid-cols-[3.5rem_1fr] gap-x-5 md:flex md:flex-col">
              {/* Line to the next step: down the side on phones, across on wide screens */}
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute left-7 top-14 h-[calc(100%-3.5rem+2rem)] w-px bg-red/35 md:left-14 md:top-7 md:h-px md:w-[calc(100%-3.5rem+1.5rem)]"
                />
              )}
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-blue text-lg font-semibold text-white ring-8 ring-cloud">
                {i + 1}
              </span>
              <div className="rounded-xl bg-white p-6 shadow-[0_1px_2px_rgb(0_40_104/0.06)] ring-1 ring-line md:mt-6 md:flex-1 md:p-7">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-red">Step {i + 1}</p>
                <h3 className="mt-2 text-xl font-medium">{step.title}</h3>
                <p className="mt-2.5 leading-relaxed">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        {cta && (
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
            {cta.note && <p className="text-[15px]">{cta.note}</p>}
          </div>
        )}
      </Container>
    </Section>
  );
}
