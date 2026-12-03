import type { Metadata } from "next";
import Link from "next/link";
import { Faqs, type Faq } from "@/components/Faqs";
import { InquirySection } from "@/components/InquirySection";
import {
  Checklist,
  CompareOptions,
  ExpertCallout,
  FeatureCards,
  Icon,
  Resources,
  SplitPoints,
  type ChecklistItem,
  type Feature,
  type Option,
  type Point,
  type Resource,
} from "@/components/Sections";
import { TopicPosts } from "@/components/TopicPosts";
import { TopicHero, TopicSteps } from "@/components/TopicPage";
import { Container, Eyebrow, Section } from "@/components/ui";
import { getSearchPlace } from "@/content/searchPlaces";
import { veterans } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "San Antonio Military & PCS Moves",
  description:
    "Veteran-owned real estate help in San Antonio: PCS moves to and from Joint Base San Antonio, buying with a VA loan, and selling or renting when you get orders.",
  alternates: { canonical: "/veterans" },
};

const help: Feature[] = [
  { ...veterans.topics[0], icon: "plane" },
  { ...veterans.topics[1], icon: "shield" },
  { ...veterans.topics[2], icon: "dollar" },
  { ...veterans.topics[3], icon: "key" },
];

/** Joint Base San Antonio locations and communities buyers often look at nearby. */
const bases = [
  {
    name: "JBSA–Fort Sam Houston",
    where: "Northeast of downtown",
    areas: ["alamo-heights", "terrell-hills", "olmos-park", "windcrest", "san-antonio"],
  },
  {
    name: "JBSA–Lackland",
    where: "Southwest side",
    areas: ["san-antonio", "leon-valley", "castroville", "lytle"],
  },
  {
    name: "JBSA–Randolph",
    where: "Northeast, by Universal City",
    areas: ["universal-city", "schertz", "cibolo", "converse", "live-oak", "selma"],
  },
  {
    name: "Camp Bullis",
    where: "Far north side, off I-10",
    areas: ["helotes", "fair-oaks-ranch", "boerne", "shavano-park"],
  },
];

const vaLoan: ChecklistItem[] = [
  {
    title: "Certificate of Eligibility",
    body: "Your COE shows the lender you qualify for VA home loan benefits. Your lender can often request it for you.",
  },
  {
    title: "No down payment for many buyers",
    body: "Many eligible borrowers can buy with no down payment, subject to the lender’s requirements.",
  },
  { title: "No monthly mortgage insurance", body: "VA loans don’t require private mortgage insurance (PMI)." },
  {
    title: "The VA funding fee",
    body: "Most borrowers pay a one-time funding fee that can often be added to the loan. Veterans receiving VA disability compensation are generally exempt.",
  },
  {
    title: "VA appraisal",
    body: "A VA appraiser checks the value and minimum property requirements, like safe utilities and a sound roof.",
  },
  {
    title: "A home you’ll live in",
    body: "VA loans are for a home you’ll live in as your primary residence, and you can use the benefit more than once.",
  },
];

const ordersOptions: Option[] = [
  {
    label: "Option 1",
    title: "Sell before you go",
    body: "Close out the home and move on with your equity.",
    icon: "dollar",
    good: ["You don’t plan to come back to San Antonio", "You want a clean break before the move", "The equity helps with your next home"],
    consider: ["Timing the sale around your report date", "Selling from a distance after you’ve left", "Which updates are worth it before listing"],
  },
  {
    label: "Option 2",
    title: "Keep it as a rental",
    body: "Hold the home and rent it out while you’re stationed elsewhere.",
    icon: "key",
    good: ["You may return to San Antonio", "Rent covers the payment and upkeep", "You have a property manager lined up"],
    consider: ["Managing repairs and tenants from away", "Insurance changes for a rental", "Whether you’ll need your VA entitlement for the next home"],
  },
];

const remote: Point[] = [
  { title: "Video tours", body: "Live video walkthroughs of the homes that fit, so you can narrow the list from anywhere." },
  { title: "Paperwork from anywhere", body: "Offers and most documents signed electronically, with every step explained." },
  {
    title: "Inspection and appraisal handled",
    body: "We meet the inspector and appraiser, send photos and notes, and keep your lender on schedule.",
  },
  {
    title: "Closing on your timeline",
    body: "Remote or mail-away closing where the title company allows, and keys ready when you arrive.",
  },
];

const resources: Resource[] = [
  {
    title: "VA home loans",
    body: "Eligibility, the Certificate of Eligibility, funding fee rules, and how VA-backed loans work.",
    href: "https://www.va.gov/housing-assistance/home-loans/",
    source: "va.gov",
  },
  {
    title: "Texas Veterans Land Board",
    body: "Home and land loan programs for eligible Texas veterans and military members, used through participating lenders.",
    href: "https://www.vlb.texas.gov/",
    source: "vlb.texas.gov",
  },
  {
    title: "Disabled veteran property tax exemptions",
    body: "Texas offers property tax exemptions for veterans with a service-connected disability, up to a full homestead exemption for veterans rated 100% disabled.",
    href: "https://comptroller.texas.gov/taxes/property-tax/exemptions/disabledvet-faq.php",
    source: "comptroller.texas.gov",
  },
];

const faqs: Faq[] = [
  {
    q: "Can I use my VA loan benefit more than once?",
    a: "Yes. The benefit can be used again, and in some cases you can have more than one VA loan at a time. Your lender can explain how your remaining entitlement works.",
  },
  {
    q: "Do sellers accept VA offers?",
    a: "Yes. A well-prepared VA offer competes well. We explain the VA appraisal to the seller’s agent up front so there are no surprises.",
  },
  {
    q: "Can I buy a home before I arrive in San Antonio?",
    a: "Many military buyers do. With video tours, electronic paperwork, and someone local handling inspections, you can be ready to move in when you arrive.",
  },
  {
    q: "Can I rent out my home when I PCS?",
    a: "Often, yes. VA loans require you to live in the home when you buy it, but many service members rent it out after moving on orders. Check your loan terms with your lender.",
  },
  {
    q: "What if my report date changes?",
    a: "Military timelines move. We build some flexibility into the contract where we can and keep your lender and title company updated if dates shift.",
  },
  {
    q: "Do you help military families rent instead of buy?",
    a: "Yes. If buying doesn’t make sense for this assignment, we can help you find a rental near your base.",
  },
];

export default function VeteransPage() {
  return (
    <>
      <TopicHero
        eyebrow="Veterans & military families"
        headline="From one veteran family to another."
        image={site.images.military}
        imageAlt="Brick ranch home under a large live oak tree"
        primary={{ href: "/buy#contact", label: "Plan my move" }}
      >
        <p>
          Get It Sold Realty is veteran-owned: John is a United States Marine Corps veteran. San Antonio is home to a
          large military community, and we understand that military moves run on someone else’s schedule.
        </p>
        <p>
          Whether you’re arriving on orders, leaving for your next duty station, or settling down after service, John
          and Irma will build a plan around your dates.
        </p>
      </TopicHero>

      <FeatureCards
        className="border-t border-line"
        eyebrow="How we help"
        headline="Moves that fit military life."
        items={help}
      />

      {/* Joint Base San Antonio */}
      <Section className="bg-cloud">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>Joint Base San Antonio</Eyebrow>
            <h2 className="text-[1.75rem] font-medium leading-tight sm:text-[2.5rem]">Living near your base.</h2>
            <p className="mt-4 text-lg leading-relaxed">
              Joint Base San Antonio spans several locations across the city. These are communities buyers often look at
              near each one. We’ll map your actual commute from any home you like.
            </p>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {bases.map((b) => (
              <li key={b.name} className="rounded-2xl bg-white p-7 ring-1 ring-line">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue text-white">
                    <Icon name="star" />
                  </span>
                  <div>
                    <h3 className="text-xl font-medium">{b.name}</h3>
                    <p className="mt-0.5 text-[15px]">{b.where}</p>
                  </div>
                </div>
                <p className="mt-6 text-sm font-medium text-blue">Nearby communities</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {b.areas.map((slug) => {
                    const p = getSearchPlace(slug);
                    return p ? (
                      <li key={slug}>
                        <Link
                          href={`/homes-for-sale/${p.slug}`}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line px-3.5 text-sm font-medium text-blue transition-colors hover:border-blue hover:bg-blue hover:text-white"
                        >
                          {p.name}
                          <span aria-hidden>→</span>
                        </Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm">Drive times depend on traffic and which gate you use.</p>
        </Container>
      </Section>

      <Checklist
        eyebrow="VA home loans"
        headline="VA loan basics."
        intro="A VA loan is one of the strongest benefits you’ve earned. Here’s what to expect."
        items={vaLoan}
        aside={
          <div className="rounded-xl bg-cloud p-6 text-[15px] leading-relaxed">
            <p className="font-medium text-blue">Your lender confirms the details</p>
            <p className="mt-1.5">
              Eligibility, rates, and terms come from your VA-approved lender. We work alongside them to keep your offer,
              inspection, and appraisal on schedule.
            </p>
          </div>
        }
      />

      <CompareOptions
        className="bg-cloud"
        eyebrow="Got orders?"
        headline="Sell your home, or keep it as a rental?"
        intro="Both can make sense. Here’s how to think about it before you leave."
        options={ordersOptions}
        note="General information, not financial or tax advice. Your lender can explain how a rental affects your next VA loan."
      />

      <SplitPoints
        eyebrow="Buying from out of state"
        headline="Find your home before you arrive."
        intro="Still at your current duty station? You can do most of the search and purchase from there."
        points={remote}
        image={{ src: "/images/portfolio/12.webp", width: 1152, height: 864 }}
        imageAlt="Two-story brick home with a metal roof and a green lawn"
        badge={{ label: "Veteran-owned", text: "John served in the U.S. Marine Corps." }}
        reverse
      />

      <ExpertCallout
        who="john"
        eyebrow="From one veteran family to another"
        headline="Your move, planned around your orders."
        body="John knows what a PCS move asks of a family. He and Irma start from your report date and work backward, so the house is ready when you are."
        points={["Report-date planning", "VA loan experience", "Video tours", "Veteran-owned"]}
        cta="Plan my move"
      />

      <Resources
        eyebrow="Benefits"
        headline="Texas and VA benefits to know."
        intro="Official sources for the programs military buyers ask about most."
        items={resources}
      />

      <TopicSteps headline="Working around your orders." steps={veterans.steps} />

      <Faqs
        className="border-t border-line"
        headline="Military move questions, answered."
        faqs={faqs}
        note="General information, not legal, tax, or lending advice. Your situation may be different."
      />

      <TopicPosts category="veterans" />

      <InquirySection defaultType="buy" />
    </>
  );
}
