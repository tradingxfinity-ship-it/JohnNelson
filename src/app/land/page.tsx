import type { Metadata } from "next";
import { Faqs, type Faq } from "@/components/Faqs";
import { InquirySection } from "@/components/InquirySection";
import {
  AreaLinks,
  Checklist,
  ExpertCallout,
  FeatureCards,
  Resources,
  SplitPoints,
  type ChecklistItem,
  type Feature,
  type Point,
  type Resource,
} from "@/components/Sections";
import { TopicPosts } from "@/components/TopicPosts";
import { TopicHero, TopicSteps } from "@/components/TopicPage";
import type { Topic } from "@/content/services";
import { land } from "@/content/services";

export const metadata: Metadata = {
  title: "Hill Country & San Antonio Land",
  description:
    "Buy or sell land, lots, and acreage around San Antonio, Canyon Lake, and the Hill Country with John and Irma Nelson, with a homebuilder's eye on what you can build.",
  alternates: { canonical: "/land" },
};

const image = {
  src: "/images/whispering-hills-lot.webp",
  alt: "Wooded Hill Country lot with cedar trees and tall grass",
  width: 1080,
  height: 1152,
};

const help: Feature[] = [
  { ...land.topics[0], icon: "search" },
  { ...land.topics[1], icon: "dollar" },
  { ...land.topics[2], icon: "hammer" },
  { ...land.topics[3], icon: "wave" },
];

const diligence: ChecklistItem[] = [
  {
    title: "Access and easements",
    body: "Legal, year-round access to a public road matters. Check shared driveways and any easements across the land.",
  },
  { title: "Electricity", body: "How far is the nearest line? Bringing power to a rural lot can be a major cost." },
  {
    title: "Water",
    body: "City or water co-op service, or a private well. Ask neighbors and well drillers about depth and water quality nearby.",
  },
  {
    title: "Septic",
    body: "Most rural lots need a permitted on-site septic system. Soil and the lot’s layout affect the type and the cost.",
  },
  { title: "Survey and boundaries", body: "A current survey shows the property lines, easements, and anything built over a line." },
  {
    title: "Deed restrictions and HOA rules",
    body: "They can limit home size, materials, livestock, manufactured homes, or short-term rentals.",
  },
  { title: "Flood zones", body: "Check the FEMA flood maps, and walk the land after a heavy rain if you can." },
  {
    title: "Edwards Aquifer recharge zone",
    body: "In parts of Bexar, Comal, and nearby counties, building over the recharge zone comes with extra state rules.",
  },
  {
    title: "Mineral rights",
    body: "In Texas, mineral rights are often owned separately from the land. Ask what comes with the sale.",
  },
  {
    title: "Agricultural valuation",
    body: "Land with an ag or wildlife valuation can have much lower property taxes, but changing how it’s used can trigger extra taxes.",
  },
];

const building: Point[] = [
  { title: "Site work", body: "Clearing, a driveway, and a level building pad: often the first surprise in a land budget." },
  {
    title: "Utilities and septic placement",
    body: "Where the well, septic field, and power run can go shapes where the house can sit.",
  },
  { title: "Views, sun, and slope", body: "Orienting the home for views, shade, and drainage before anything is poured." },
  {
    title: "A budget beyond the house",
    body: "Permits, utility connections, and site prep added up before you buy, so the land fits the whole plan.",
  },
];

const financing: Feature[] = [
  { title: "Cash", body: "The simplest way to buy land, and often the strongest offer.", icon: "dollar" },
  {
    title: "Land loans",
    body: "Usually a larger down payment and shorter terms than a home loan. Local banks and credit unions often offer them.",
    icon: "document",
  },
  {
    title: "Construction-to-permanent loans",
    body: "One loan to buy the lot and build the home, then roll into a regular mortgage.",
    icon: "hammer",
  },
  {
    title: "Veterans Land Board",
    body: "Eligible Texas veterans may qualify for the state’s land loan program through the Texas Veterans Land Board.",
    icon: "star",
  },
];

const areas = [
  { slug: "canyon-lake", note: "Lake-area lots and Hill Country views" },
  { slug: "spring-branch", note: "Wooded lots and acreage north of the city" },
  { slug: "bulverde", note: "Room to spread out, close to San Antonio" },
  { slug: "boerne", note: "Hill Country acreage near a small-town center" },
  { slug: "fischer", note: "Rural Comal County land" },
  { slug: "blanco", note: "Ranch land and open country" },
  { slug: "bandera", note: "Hill Country ranches and acreage" },
  { slug: "la-vernia", note: "Country land southeast of the city" },
  { slug: "floresville", note: "Acreage south of San Antonio" },
];

const resources: Resource[] = [
  {
    title: "Flood maps",
    body: "Look up any address on FEMA’s official flood maps before you buy.",
    href: "https://msc.fema.gov/portal/home",
    source: "fema.gov",
  },
  {
    title: "Edwards Aquifer program",
    body: "Rules for building over the Edwards Aquifer recharge and contributing zones.",
    href: "https://www.tceq.texas.gov/permitting/eapp",
    source: "tceq.texas.gov",
  },
  {
    title: "On-site septic systems",
    body: "How septic systems are permitted in Texas, and who to contact in each county.",
    href: "https://www.tceq.texas.gov/permitting/ossf",
    source: "tceq.texas.gov",
  },
  {
    title: "Agricultural and timber valuation",
    body: "How ag and timber valuation works for property taxes in Texas.",
    href: "https://comptroller.texas.gov/taxes/property-tax/ag-timber/",
    source: "comptroller.texas.gov",
  },
  {
    title: "Veterans land loans",
    body: "The Texas Veterans Land Board’s land loan program for eligible veterans.",
    href: "https://www.vlb.texas.gov/",
    source: "vlb.texas.gov",
  },
];

const selling: Topic[] = [
  {
    title: "Gather the facts",
    body: "Survey, utilities, access, and restrictions in one place, so buyers don’t have to guess.",
  },
  {
    title: "Price it with real comparisons",
    body: "Recent land sales nearby, compared by acre, lot, and what can be built.",
  },
  {
    title: "Market what it can become",
    body: "Photos, maps, and a clear picture of the land’s potential for buyers and builders.",
  },
];

const faqs: Faq[] = [
  {
    q: "Can I put a manufactured home on my land?",
    a: "It depends on the deed restrictions, HOA rules, and county or city rules for that lot. We check before you make an offer.",
  },
  {
    q: "Do I need a survey to buy land?",
    a: "It’s strongly recommended. A current survey shows the boundaries, easements, and access, and lenders and title companies often require one.",
  },
  {
    q: "How long does it take to get electricity to a lot?",
    a: "It varies with the distance to the nearest line and the utility’s schedule. Call the local electric provider early for an estimate before you buy.",
  },
  {
    q: "How much does a septic system cost?",
    a: "It depends on the soil, the lot, and the type of system the site needs. Get estimates from local installers during your option period.",
  },
  {
    q: "Can I get a loan for land?",
    a: "Yes, but land loans usually need a larger down payment than a home loan. If you plan to build soon, a construction-to-permanent loan may be an option.",
  },
  {
    q: "What is an ag exemption?",
    a: "It’s usually an agricultural valuation: qualifying land is taxed on its farm or ranch use instead of market value. Changing the use can trigger extra taxes, so check the details with the county appraisal district.",
  },
];

export default function LandPage() {
  return (
    <>
      <TopicHero
        eyebrow="Land & acreage"
        headline="Land, lots, and room to build."
        image={image}
        imageAlt="Wooded Hill Country lot"
        primary={{ href: "/homes?type=Land", label: "See land for sale" }}
      >
        <p>
          Buying land is different from buying a house. What matters is what you can do with it: access, utilities,
          restrictions, and what it will cost to build.
        </p>
        <p>
          With John’s homebuilding and investing background, we help you look past the price per acre to the land’s
          real potential, whether you’re buying a Hill Country lot or selling acreage.
        </p>
      </TopicHero>

      <FeatureCards
        className="border-t border-line"
        eyebrow="How we help"
        headline="Buying, selling, and building on land."
        items={help}
      />

      <Checklist
        className="bg-cloud"
        eyebrow="Before you buy"
        headline="The land checklist."
        intro="Ten things we check on every piece of land, so it fits what you plan to do with it."
        items={diligence}
        aside={
          <div className="rounded-xl bg-white p-6 text-[15px] leading-relaxed ring-1 ring-line">
            <p className="font-medium text-blue">Use your option period</p>
            <p className="mt-1.5">
              In Texas, buyers commonly pay for a set number of days to investigate before they’re committed. That’s the
              time to get estimates for power, water, septic, and site work.
            </p>
          </div>
        }
      />

      <SplitPoints
        eyebrow="Building on your land"
        headline="Know what it costs to build before you buy."
        intro="The lot price is only part of the story. John looks at the land the way a builder does."
        points={building}
        image={{ src: "/images/portfolio/22.webp", width: 1152, height: 864 }}
        imageAlt="Newly built two-story modern home on a Hill Country lot"
        badge={{ label: "A builder’s eye", text: "John is an experienced homebuilder." }}
      />

      <FeatureCards
        className="bg-cloud"
        eyebrow="Paying for land"
        headline="Ways to finance a land purchase."
        intro="Land is financed differently from a house. A lender confirms what you qualify for."
        items={financing}
        columns={4}
      />

      <AreaLinks
        eyebrow="Where we help"
        headline="Land around San Antonio and the Hill Country."
        intro="A few of the areas where buyers look for lots and acreage. Each link shows land and homes for sale there."
        areas={areas}
      />

      <ExpertCallout
        who="john"
        eyebrow="Thinking about building?"
        headline="Talk to a builder before you buy the lot."
        body="A quick conversation with John can save you from buying land that doesn’t fit your plans or budget. He’ll walk you through access, utilities, and site work before you commit."
        points={["Site work", "Utilities", "Septic", "Building costs"]}
        cta="Talk to John"
      />

      <Resources
        eyebrow="Official sources"
        headline="Helpful links for land buyers."
        items={resources}
        note="Rules vary by county and city. We’ll help you find the right office for any property."
      />

      <TopicSteps
        headline="Selling land, step by step."
        steps={selling}
        cta={{ href: "/sell#contact", label: "Get a value opinion for your land" }}
      />

      <Faqs
        className="border-t border-line"
        headline="Land questions, answered."
        faqs={faqs}
        note="General information, not legal, tax, or lending advice. Your situation may be different."
      />

      <TopicPosts category="land" />

      <InquirySection defaultType="buy" />
    </>
  );
}
