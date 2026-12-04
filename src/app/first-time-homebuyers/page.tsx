import type { Metadata } from "next";
import Link from "next/link";
import { AssistancePrograms } from "@/components/AssistancePrograms";
import { Faqs, type Faq } from "@/components/Faqs";
import { InquirySection } from "@/components/InquirySection";
import { JsonLd } from "@/components/JsonLd";
import { TopicGrid, TopicHero, TopicSteps } from "@/components/TopicPage";
import { Container, Section } from "@/components/ui";
import type { Topic } from "@/content/services";
import { site } from "@/content/site";
import { breadcrumbs } from "@/lib/structuredData";

/**
 * First-time homebuyers, featuring Irma (from John's notes, December 2026).
 * Irma connects buyers with lenders and assistance programs; she doesn't make
 * or approve loans, so the copy never says she qualifies anyone.
 */

export const metadata: Metadata = {
  title: "First-Time Home Buyers in San Antonio: Down Payment Help",
  description:
    "Buying your first home in San Antonio? Irma Nelson helps first-time buyers understand mortgage qualification, find down payment assistance, and find the right home, in English or Spanish.",
  alternates: { canonical: "/first-time-homebuyers" },
};

const image = {
  src: "/images/two-story-home-porch.webp",
  alt: "Two-story starter home with a brick front porch",
  width: 1536,
  height: 1080,
};

const help: Topic[] = [
  {
    title: "Know your budget before you shop",
    body: "Irma connects you early with trusted lenders who can explain your loan options and what you can comfortably afford, so you shop with a real number, not a guess.",
  },
  {
    title: "Understand what it takes to qualify",
    body: "Credit, income, debts, savings, and paperwork: Irma helps you understand what lenders look at and how to get ready, then a lender confirms your preapproval.",
  },
  {
    title: "Find help with the down payment",
    body: "Many buyers don’t realize they may qualify for down payment or closing cost assistance. Irma points you to the programs that may fit and lenders who work with them.",
  },
  {
    title: "Find the right home, not just a house",
    body: "Irma checks new listings and price drops several times a day and sends you homes that fit your budget and your life, instead of leaving you to sort through alerts.",
  },
  {
    title: "From offer to closing",
    body: "Offers, the option period, inspections, appraisal, and title: Irma explains each step and coordinates with the lender and title company so nothing slips.",
  },
  {
    title: "In English or Spanish",
    body: "Irma is bilingual, so you can ask every question and read every step in the language you’re most comfortable with. Se habla español.",
  },
];

const steps: Topic[] = [
  {
    title: "Talk with Irma",
    body: "A no-pressure conversation about your goals, timing, and budget, and what to do first.",
  },
  {
    title: "Get ready with a lender",
    body: "Irma introduces lenders who explain your options and assistance programs. You get preapproved and take any required homebuyer class.",
  },
  {
    title: "Find your home and close",
    body: "Irma searches daily, helps you make a strong offer, and guides you through inspection, appraisal, and closing.",
  },
];

const faqs: Faq[] = [
  {
    q: "Who counts as a first-time homebuyer?",
    a: "Many Texas programs count you as a first-time buyer if you haven’t owned your main home in the past three years, so you may qualify even if you owned a home before. Some programs, like Home Sweet Texas and My Choice Texas Home, don’t require it at all. Your lender confirms which rules apply to you.",
  },
  {
    q: "How much money do I need to buy a home?",
    a: "Plan for a down payment, closing costs, and a few smaller costs before closing, like earnest money, an option fee, and the inspection. Some loans need a small down payment, eligible VA borrowers may need none, and assistance programs can help with the down payment and closing costs. A lender can give you real numbers for your situation.",
  },
  {
    q: "What credit score do I need?",
    a: "It depends on the loan and the lender. Several Texas assistance programs list a 620 minimum credit score. If you’re not there yet, a lender can tell you what to work on, and Irma can help you plan your timing.",
  },
  {
    q: "Does Irma approve my loan?",
    a: "No. Lenders make and approve loans. Irma helps you understand the process, introduces you to trusted lenders and assistance programs, and stays in touch with your lender through closing. You’re always free to choose any lender you like.",
  },
  {
    q: "Do I have to take a homebuyer class?",
    a: "Many assistance programs require one, including the City of San Antonio’s HIP program (an 8-hour HUD-approved class). It’s also a good idea even when it isn’t required.",
  },
  {
    q: "Why do I have to sign an agreement before touring homes?",
    a: "Since January 1, 2026, Texas law requires a written agreement between a buyer and their agent before showing a home. Irma will walk you through what it covers, how long it lasts, and how your agent is paid. Compensation is negotiable.",
  },
  {
    q: "Can we do everything in Spanish?",
    a: "Yes. Irma is fluent in Spanish and can guide you through the whole process in Spanish. Se habla español.",
  },
];

export default function FirstTimeHomebuyersPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Buy", path: "/buy" },
          { name: "First-time homebuyers", path: "/first-time-homebuyers" },
        ])}
      />

      <TopicHero
        eyebrow="First-time homebuyers"
        headline="Your first home may be closer than you think."
        image={image}
        imageAlt={image.alt}
        primary={{ href: "#contact", label: "Talk to Irma" }}
      >
        <p>
          Buying your first home can feel overwhelming, and many people don’t realize what options they have. Irma Nelson
          has spent 20 years helping first-time buyers in San Antonio understand what it takes to qualify, find down
          payment assistance, and find the right home.
        </p>
        <p>She works with you in English or Spanish, from the first conversation to the day you get your keys.</p>
      </TopicHero>

      {/* Irma */}
      <Section className="border-t border-line">
        <Container>
          <div className="grid gap-8 rounded-xl bg-blue p-7 text-white sm:p-10 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-14">
            <div>
              <p className="text-sm font-medium text-red-light">Your agent</p>
              <h2 className="mt-2 text-[1.75rem] font-medium leading-tight text-white sm:text-4xl">Irma Nelson</h2>
              <p className="mt-1 text-[15px] text-white/75">
                Real Estate Agent · Buyer &amp; Seller Specialist · English &amp; Spanish
              </p>
              <p className="mt-5 max-w-xl leading-relaxed text-white/85">
                Irma’s network of trusted lenders and her experience with down payment assistance programs help buyers see
                what’s possible sooner. She checks the market several times a day, answers quickly, and keeps you updated
                so you always know what happens next.
              </p>
              <Link href="/about#irma" className="mt-5 inline-flex font-medium text-white underline underline-offset-4">
                More about Irma
              </Link>
            </div>
            <dl className="grid gap-4 border-t border-white/20 pt-6 text-[15px] lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div>
                <dt className="text-sm text-white/70">Call Irma directly</dt>
                <dd className="mt-1">
                  <a href={site.contact.irmaPhoneHref} className="text-lg font-medium text-white underline-offset-4 hover:underline">
                    {site.contact.irmaPhoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-white/70">Languages</dt>
                <dd className="mt-1 font-medium">
                  English · <span lang="es">Español</span>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-white/70">Experience</dt>
                <dd className="mt-1 font-medium">20 years in real estate</dd>
              </div>
            </dl>
          </div>
        </Container>
      </Section>

      <TopicGrid eyebrow="How Irma helps" headline="From “Can I afford this?” to the keys in your hand." topics={help} />

      <AssistancePrograms />

      <TopicSteps
        headline="Three steps to your first home."
        steps={steps}
        cta={{
          href: "#contact",
          label: "Start with step 1",
          note: (
            <>
              Or call Irma at{" "}
              <a href={site.contact.irmaPhoneHref} className="font-medium text-blue underline underline-offset-4">
                {site.contact.irmaPhoneDisplay}
              </a>
              . <span lang="es">Se habla español.</span>
            </>
          ),
        }}
      />

      <Faqs
        className="border-t border-line"
        headline="First-time buyer questions, answered."
        faqs={faqs}
        note="General information, not legal, tax, or lending advice. Your situation may be different."
      />

      <InquirySection defaultType="buy" />
    </>
  );
}
