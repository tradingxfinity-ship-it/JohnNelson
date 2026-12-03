import type { Metadata } from "next";
import { Faqs, type Faq } from "@/components/Faqs";
import { InquirySection } from "@/components/InquirySection";
import {
  AreaLinks,
  Checklist,
  ExpertCallout,
  FeatureCards,
  SplitPoints,
  TrackRecord,
  type ChecklistItem,
  type Feature,
  type Point,
} from "@/components/Sections";
import { TopicPosts } from "@/components/TopicPosts";
import { TopicHero, TopicSteps } from "@/components/TopicPage";
import { luxury, type Topic } from "@/content/services";

export const metadata: Metadata = {
  title: "San Antonio Luxury Homes",
  description:
    "Buy or sell a higher-value home in San Antonio and the Hill Country with John and Irma Nelson: careful presentation, discretion, and a builder's eye on quality.",
  alternates: { canonical: "/luxury" },
};

const image = {
  src: "/images/portfolio/48.webp",
  alt: "Two-story stone and brick home at sunset with Hill Country views, sold by the team",
  width: 1152,
  height: 864,
};

const help: Feature[] = [
  { ...luxury.topics[0], icon: "camera" },
  { ...luxury.topics[1], icon: "lock" },
  { ...luxury.topics[2], icon: "sparkle" },
  { ...luxury.topics[3], icon: "handshake" },
];

const sellerPlan: Point[] = [
  {
    title: "Pricing a one-of-a-kind home",
    body: "Higher-value homes have fewer true comparisons, so we look closely at recent nearby sales and what sets your home apart.",
  },
  {
    title: "Presentation and staging",
    body: "Irma’s traditional and virtual staging, plus professional photography, so the home shows at its best online and in person.",
  },
  {
    title: "Marketing what matters",
    body: "Views, outdoor living, finishes, and the lot, presented to the buyers most likely to value them.",
  },
  {
    title: "Private, qualified showings",
    body: "Preapproval or proof of funds before showings, arranged around your schedule and privacy.",
  },
  {
    title: "Negotiation through appraisal",
    body: "Terms that hold up at appraisal and closing, with a plan if the appraisal comes in low.",
  },
];

const buyerChecks: ChecklistItem[] = [
  { title: "Roof and structure", body: "Age, materials, and signs of past repairs or storm damage." },
  { title: "Foundation and drainage", body: "Grading, gutters, and how water moves around the home." },
  { title: "Heating and cooling", body: "System age, zoning, and how well the home holds temperature in a Texas summer." },
  { title: "Windows and insulation", body: "Quality and efficiency, which show up in comfort and utility bills." },
  { title: "Finishes and craftsmanship", body: "Custom work versus builder-grade, and what it would cost to upgrade." },
  { title: "Outdoor living, pools, and spas", body: "Equipment age, surfaces, and upkeep costs." },
  { title: "Lot, views, and privacy", body: "What’s around the home today, and what could be built nearby." },
  { title: "Taxes, insurance, and HOA", body: "Property taxes, insurance quotes, and HOA rules checked before you commit." },
];

const buying: Feature[] = [
  {
    title: "Jumbo loans",
    body: "Loans above the standard limit usually need stronger credit, more savings in reserve, and a larger down payment.",
    icon: "document",
  },
  { title: "Proof of funds", body: "Paying cash? A recent statement or lender letter makes your offer stronger.", icon: "dollar" },
  {
    title: "Appraisal gaps",
    body: "If the appraisal comes in below the price, knowing your plan for the difference up front matters.",
    icon: "chart",
  },
  {
    title: "Insurance early",
    body: "Get insurance quotes during your option period. Roof age, pools, and location can change the price a lot.",
    icon: "shield",
  },
];

const areas = [
  { slug: "alamo-heights", note: "Established homes close to the city center" },
  { slug: "olmos-park", note: "Historic homes on large lots" },
  { slug: "terrell-hills", note: "Tree-lined streets and larger homes" },
  { slug: "shavano-park", note: "Larger lots on the north side" },
  { slug: "hill-country-village", note: "Wooded lots off US-281" },
  { slug: "stone-oak", note: "Gated communities and newer homes" },
  { slug: "boerne", note: "Hill Country estates and acreage" },
  { slug: "fair-oaks-ranch", note: "Larger lots between San Antonio and Boerne" },
  { slug: "canyon-lake", note: "Lake-area and view homes" },
];

const steps: Topic[] = [
  {
    title: "A private consultation",
    body: "Your goals, timing, and privacy needs, and a clear view of what your home could sell for.",
  },
  {
    title: "Prepare and present",
    body: "Repairs worth doing, staging, and photography that show the home at its best.",
  },
  {
    title: "Market and negotiate",
    body: "Qualified buyers, careful showings, and negotiation through appraisal and closing.",
  },
];

const faqs: Faq[] = [
  {
    q: "How do you price a one-of-a-kind home?",
    a: "With fewer directly comparable sales, we look at recent sales nearby, adjust for size, lot, views, and finishes, and watch how buyers respond in the first weeks.",
  },
  {
    q: "Can I sell my home privately?",
    a: "Some sellers prefer limited marketing. MLS rules govern how a listing can be marketed, so we’ll explain the options and what each means for your price and privacy.",
  },
  {
    q: "Do buyers need proof of funds before a showing?",
    a: "For many higher-value listings, yes. We can ask for a preapproval letter or proof of funds before showings to protect your privacy and time.",
  },
  {
    q: "What is a jumbo loan?",
    a: "A mortgage above the standard loan limit. It usually needs stronger credit, a larger down payment, and more savings in reserve. Your lender can explain current limits and terms.",
  },
  {
    q: "Will you stage my home?",
    a: "Irma offers traditional and virtual staging. We’ll recommend what makes sense for your home and timeline.",
  },
  {
    q: "What if the appraisal comes in low?",
    a: "It happens with unique homes. Options include renegotiating, the buyer covering the gap, or challenging the appraisal with better comparisons. We plan for it before it happens.",
  },
];

export default function LuxuryPage() {
  return (
    <>
      <TopicHero
        eyebrow="Luxury homes"
        headline="Higher-value homes, handled with care."
        image={image}
        imageAlt="Stone and brick home at sunset"
        primary={{ href: "/sell#contact", label: "What’s my home worth?" }}
      >
        <p>
          A higher-value home deserves careful presentation, real market knowledge, and a team that understands
          quality. From Hill Country views to San Antonio’s finest neighborhoods, we help buyers and sellers move with
          confidence.
        </p>
        <p>
          John’s experience as a homebuilder and investor means an informed eye on construction, finishes, and condition,
          on both sides of the deal.
        </p>
      </TopicHero>

      <TrackRecord />

      <FeatureCards
        eyebrow="How we help"
        headline="Selling and buying at a higher price point."
        items={help}
        columns={4}
      />

      <SplitPoints
        className="bg-cloud"
        eyebrow="For sellers"
        headline="A selling plan built for your home."
        intro="Higher-value homes sell on details. Here’s how we bring them out."
        points={sellerPlan}
        image={{ src: "/images/portfolio/14.webp", width: 1152, height: 864 }}
        imageAlt="Modern home with walls of glass lit up at dusk"
        badge={{ label: "Staging", text: "Irma stages homes to show their best." }}
      />

      <Checklist
        eyebrow="For buyers"
        headline="What John looks at in a higher-value home."
        intro="Beautiful finishes can hide expensive problems. A builder’s walkthrough helps you know what to ask your inspector."
        items={buyerChecks}
        aside={
          <div className="rounded-xl bg-cloud p-6 text-[15px] leading-relaxed">
            <p className="font-medium text-blue">Always get a professional inspection</p>
            <p className="mt-1.5">
              John’s walkthrough doesn’t replace a licensed inspector. It helps you focus the inspection on what matters
              most for that home.
            </p>
          </div>
        }
      />

      <FeatureCards
        className="bg-cloud"
        eyebrow="Financing"
        headline="Buying at a higher price point."
        intro="A few things that work differently above the typical price range. Your lender confirms the details."
        items={buying}
        columns={4}
      />

      <AreaLinks
        eyebrow="Where we help"
        headline="Higher-value homes around San Antonio."
        intro="A few of the areas where we help buyers and sellers of higher-value homes."
        areas={areas}
      />

      <ExpertCallout
        who="both"
        eyebrow="Discreet, experienced representation"
        headline="Two professionals. One careful plan for your home."
        body="Irma brings staging and presentation; John brings a builder’s eye and broker’s negotiation. Together, more than 40 years of experience on your side."
        points={["Staging", "Private showings", "Builder’s eye", "Negotiation"]}
        cta="Request a private consultation"
      />

      <TopicSteps
        headline="Selling a higher-value home."
        steps={steps}
        cta={{ href: "/sell#contact", label: "What’s my home worth?" }}
      />

      <Faqs
        className="border-t border-line"
        headline="Luxury home questions, answered."
        faqs={faqs}
        note="General information, not legal, tax, or lending advice. Your situation may be different."
      />

      <TopicPosts category="luxury" />

      <InquirySection defaultType="sell" />
    </>
  );
}
