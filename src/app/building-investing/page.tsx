import type { Metadata } from "next";
import { Faqs, type Faq } from "@/components/Faqs";
import { InquirySection } from "@/components/InquirySection";
import {
  Checklist,
  CompareOptions,
  ExpertCallout,
  FeatureCards,
  Icon,
  SplitPoints,
  type ChecklistItem,
  type Feature,
  type Option,
  type Point,
} from "@/components/Sections";
import { TopicPosts } from "@/components/TopicPosts";
import { TopicHero, TopicSteps } from "@/components/TopicPage";
import { Container, Eyebrow, Section } from "@/components/ui";
import { buildingInvesting, type Topic } from "@/content/services";

export const metadata: Metadata = {
  title: "San Antonio Remodeling & Investing",
  description:
    "Construction insight, renovation planning, property condition, and investment property analysis in San Antonio from John and Irma Nelson.",
  alternates: { canonical: "/building-investing" },
};

const image = {
  src: "/images/living-room-beamed-ceiling.webp",
  alt: "Living room with a beamed vaulted ceiling",
  width: 768,
  height: 576,
};

const building: Feature[] = [
  { ...buildingInvesting.building[0], icon: "hammer" },
  { ...buildingInvesting.building[1], icon: "ruler" },
  { ...buildingInvesting.building[2], icon: "search" },
  { ...buildingInvesting.building[3], icon: "dollar" },
];

const sellOptions: Option[] = [
  {
    label: "Least work",
    title: "Sell as-is",
    body: "List the home in its current condition.",
    icon: "key",
    good: ["You want a quicker, simpler sale", "Repairs would cost more than they’d add", "Cash and investor buyers are a good fit"],
    consider: ["A lower price than an updated home", "Repair requests after the buyer’s inspection", "Some loans require certain repairs"],
  },
  {
    label: "Most common",
    title: "Light updates",
    body: "Fresh paint, fixtures, flooring, and curb appeal.",
    icon: "sparkle",
    good: ["The home is sound but dated", "Small fixes clear up inspection items", "You have a few weeks before listing"],
    consider: ["Cost and time before you can list", "Choosing updates buyers actually value"],
  },
  {
    label: "Biggest project",
    title: "Full remodel",
    body: "Kitchens, baths, layouts, and major systems.",
    icon: "hammer",
    good: ["You plan to stay for years", "The home needs major work anyway", "You want it done your way"],
    consider: ["Rarely earns back its full cost right before a sale", "Permits, timelines, and budget overruns"],
  },
];

const repairs: ChecklistItem[] = [
  { title: "Roof", body: "Age, missing shingles, and leaks. Insurers and buyers both ask about it." },
  { title: "Foundation", body: "Cracks, sticking doors, and uneven floors are common in Texas clay soils." },
  { title: "Heating and cooling", body: "System age and how it’s been maintained." },
  { title: "Plumbing and water heater", body: "Leaks, old supply lines, and water heater age." },
  { title: "Electrical", body: "Outdated panels, ungrounded outlets, and DIY wiring." },
  { title: "Drainage and grading", body: "Water should move away from the house, not toward it." },
  { title: "Windows and doors", body: "Seals, operation, and signs of water getting in." },
  { title: "Wood rot and pests", body: "Trim, siding, and signs of termites or other pests." },
];

const investing: Point[] = [
  { title: buildingInvesting.investing[0].title, body: buildingInvesting.investing[0].body },
  { title: buildingInvesting.investing[1].title, body: buildingInvesting.investing[1].body },
  {
    title: "Homes that need work",
    body: "Value-add properties priced with a realistic repair budget, judged with a builder’s eye before you buy.",
  },
  { title: buildingInvesting.investing[2].title, body: buildingInvesting.investing[2].body },
];

/** The numbers on a rental, grouped like a simple deal sheet. No figures: they depend on the property. */
const dealSheet = [
  { group: "Getting in", rows: ["Purchase price and closing costs", "Repairs and updates", "Loan down payment and terms"] },
  { group: "Money in", rows: ["Market rent", "Other income, like parking or storage"] },
  {
    group: "Money out",
    rows: ["Mortgage payment", "Property taxes", "Insurance", "HOA dues", "Repairs and big replacements", "Empty months between tenants", "Property management"],
  },
];

const steps: Topic[] = [
  { title: "Walk the property", body: "John looks at condition, systems, and what the home could become." },
  { title: "Run the numbers", body: "Repairs, rent, taxes, and financing laid out together, before you make an offer." },
  { title: "Decide with confidence", body: "Buy, pass, or negotiate, with a clear picture of the risks and the upside." },
];

const faqs: Faq[] = [
  {
    q: "Is it worth remodeling before I sell?",
    a: "Usually only small, targeted updates pay off right before a sale. Big remodels rarely earn back their full cost. We’ll compare selling as-is with updating first, based on your home and the market.",
  },
  {
    q: "Should I get an inspection before I list?",
    a: "A pre-listing inspection can find problems early, so you can fix them or price them in instead of negotiating under pressure later.",
  },
  {
    q: "Can I buy a home that needs foundation work?",
    a: "Yes, with a plan. Get a structural engineer’s evaluation and repair estimates during your option period so the price reflects the work.",
  },
  {
    q: "Do you work with first-time investors?",
    a: "Yes. We’ll help you set goals, understand the numbers, and find a property that fits, whether it’s a single rental or a home you’ll live in first.",
  },
  {
    q: "How do property taxes work on a rental?",
    a: "Texas has no state income tax, but property taxes are relatively high, and a rental doesn’t get the homestead exemption. We factor that into the numbers. Talk with your tax professional about your situation.",
  },
];

export default function BuildingInvestingPage() {
  return (
    <>
      <TopicHero
        eyebrow="Building, remodeling & investing"
        headline="See a property’s potential, and its problems."
        image={image}
        imageAlt="Living room with a beamed vaulted ceiling"
        primary={{ href: "/sell#contact", label: "What’s my home worth?" }}
      >
        <p>
          John is an experienced real estate investor, homebuilder, and renovation professional. He understands what goes
          into building a home, judging its condition, managing renovations, and analyzing an investment.
        </p>
        <p>
          That hands-on experience helps you see both the opportunities and the challenges of a property before you
          commit, whether you’re buying, selling, remodeling, or investing.
        </p>
      </TopicHero>

      <FeatureCards
        className="border-t border-line"
        eyebrow="Building & remodeling"
        headline="A builder’s eye on every home."
        items={building}
        columns={4}
      />

      <CompareOptions
        className="bg-cloud"
        eyebrow="Before you sell"
        headline="Sell as-is, update, or remodel?"
        intro="An honest comparison based on cost, timing, and likely price."
        options={sellOptions}
        note="Every home is different. We’ll walk through the numbers for yours."
      />

      <Checklist
        eyebrow="Property condition"
        headline="What buyers and inspectors notice first."
        intro="These are the items that most often come up in inspections and repair negotiations."
        items={repairs}
        aside={
          <div className="rounded-xl bg-cloud p-6 text-[15px] leading-relaxed">
            <p className="font-medium text-blue">No surprises at inspection</p>
            <p className="mt-1.5">
              John’s walkthrough helps you know what an inspector is likely to flag, so you can fix it, price it in, or
              plan your negotiation.
            </p>
          </div>
        }
      />

      <SplitPoints
        className="bg-cloud"
        eyebrow="Real estate investing"
        headline="Investing with your eyes open."
        intro="For first-time and experienced investors alike, we look at the numbers and the property together."
        points={investing}
        image={{ src: "/images/portfolio/11.webp", width: 1152, height: 864 }}
        imageAlt="Renovated open living room with a vaulted ceiling and skylights"
        badge={{ label: "An investor’s eye", text: "John is an experienced real estate investor." }}
        reverse
      />

      {/* Deal sheet */}
      <Section id="investing">
        <Container className="grid gap-12 lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-16">
          <div>
            <Eyebrow>Run the numbers</Eyebrow>
            <h2 className="text-[1.75rem] font-medium leading-tight sm:text-[2.5rem]">The numbers we look at together.</h2>
            <p className="mt-4 text-lg leading-relaxed">
              A rental that looks good on rent alone can lose money once taxes, insurance, and repairs are counted. We lay
              every cost next to the income before you make an offer.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed">
              In Texas, property taxes are one of the biggest costs on a rental, and rentals don’t get the homestead
              exemption.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-30px_rgb(0_40_104/0.45)] ring-1 ring-line">
            <div className="flex items-center justify-between bg-blue px-7 py-5 text-white">
              <p className="font-medium text-white">Rental deal sheet</p>
              <Icon name="chart" className="text-red-light" />
            </div>
            <div className="divide-y divide-line">
              {dealSheet.map((g) => (
                <div key={g.group} className="px-7 py-5">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-red">{g.group}</p>
                  <ul className="mt-3 space-y-2">
                    {g.rows.map((r) => (
                      <li key={r} className="flex items-center justify-between gap-4 text-[15px] text-blue">
                        {r}
                        <span aria-hidden className="h-px w-16 shrink-0 border-b border-dashed border-line" />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="flex items-center justify-between bg-cloud px-7 py-5">
                <p className="font-medium text-blue">Monthly cash flow and return</p>
                <span className="rounded-full bg-blue px-3 py-1 text-xs font-medium text-white">The answer</span>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <ExpertCallout
        who="john"
        eyebrow="Builder, investor, broker"
        headline="Walk a property with someone who has built and invested."
        body="Before you buy a fixer-upper, a rental, or a home you plan to remodel, John can walk it with you and give you a practical read on condition, costs, and potential."
        points={["Condition", "Repair budgets", "Rental numbers", "Resale potential"]}
        cta="Talk to John"
      />

      <TopicSteps headline="How we look at a property with you." steps={steps} />

      <Faqs
        className="border-t border-line"
        headline="Remodeling and investing questions, answered."
        faqs={faqs}
        note="General information, not legal, tax, or financial advice. Your situation may be different."
      />

      <TopicPosts category="building-investing" />

      <InquirySection defaultType="buy" />
    </>
  );
}
