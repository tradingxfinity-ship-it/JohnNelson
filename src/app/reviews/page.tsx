import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Reviews, Stars } from "@/components/Reviews";
import { ShareReview } from "@/components/ShareReview";
import { Container, Eyebrow, Section } from "@/components/ui";
import { site } from "@/content/site";
import { breadcrumbs } from "@/lib/structuredData";

const { rating, reviewCount, testimonials } = site.zillow;

export const metadata: Metadata = {
  title: "Client Reviews and Testimonials, San Antonio Real Estate Agents",
  description: `Read what buyers, sellers, and renters say about Irma and John Nelson of Get It Sold Realty: ${rating} stars across ${reviewCount} Zillow reviews.`,
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ])}
      />

      <Section className="pb-0! pt-8! lg:pt-10!">
        <Container>
          <Eyebrow>Reviews</Eyebrow>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            What clients say about Irma and John.
          </h1>
          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg">
            <Stars />
            <span>
              {rating} stars from {reviewCount} Zillow reviews by sellers, buyers, and renters.
            </span>
          </p>
        </Container>
      </Section>

      {testimonials.length > 0 && (
        <Section>
          <Container>
            <h2 className="text-[1.75rem] font-medium leading-tight sm:text-4xl">In their words.</h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t, i) => (
                <li key={i} className="flex flex-col rounded-lg bg-cloud p-6 sm:p-7">
                  <figure className="flex flex-1 flex-col">
                    <Stars />
                    <blockquote className="mt-4 flex-1 text-[17px] leading-relaxed text-blue">“{t.quote}”</blockquote>
                    <figcaption className="mt-5 text-sm">
                      <span className="font-medium text-blue">{t.name}</span>
                      {t.context && <span> · {t.context}</span>}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      <Reviews all />

      <Section id="share" className="border-t border-line">
        <Container className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-12">
          <div>
            <Eyebrow>Share your experience</Eyebrow>
            <h2 className="text-[1.75rem] font-medium leading-tight sm:text-4xl">Worked with Irma and John?</h2>
            <p className="mt-4 max-w-md leading-relaxed">
              Tell them how it went. Your note goes straight to Irma and John, and with your OK they may share it here to help
              other families decide.
            </p>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed">
              Only your first name and last initial are ever shown. Your email stays private.
            </p>
          </div>
          <ShareReview />
        </Container>
      </Section>
    </>
  );
}
