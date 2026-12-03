import type { Metadata } from "next";
import { Faqs, type Faq } from "@/components/Faqs";
import { InquirySection } from "@/components/InquirySection";
import {
  Checklist,
  CompareOptions,
  ExpertCallout,
  FeatureCards,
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
import { seniorTransitions } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Downsizing & Senior Moves, San Antonio",
  description:
    "Downsizing, aging in place, inherited homes, and helping a parent move in San Antonio. John and Irma Nelson explain your options and help you decide without pressure.",
  alternates: { canonical: "/senior-transitions" },
};

const situations: Feature[] = [
  { ...seniorTransitions.situations[0], icon: "smallHome" },
  { ...seniorTransitions.situations[1], icon: "home" },
  { ...seniorTransitions.situations[2], icon: "document" },
  { ...seniorTransitions.situations[3], icon: "family" },
];

const downsizing: Point[] = [
  {
    title: "Decide what you need next",
    body: "Single-story living, fewer stairs, a smaller yard, or being closer to family: we start with how you want to live.",
  },
  {
    title: "Know what your home is worth",
    body: "A clear price range for the home you’re leaving, so you can plan the budget for the next one.",
  },
  {
    title: "Sort a lifetime of belongings",
    body: "Keep, give to family, sell, or donate. When you want help, we can point you to local movers and estate sale companies.",
  },
  {
    title: "Time both moves",
    body: "Buy first, sell first, or ask for extra time after closing: we lay out the options so you only move once.",
  },
  {
    title: "Prepare and sell",
    body: "Simple updates and staging that help the home sell, without a big remodel.",
  },
];

const options: Option[] = [
  {
    label: "Option 1",
    title: "Sell now",
    body: "Turn the home’s value into your next chapter.",
    icon: "dollar",
    good: ["You want less upkeep", "The equity will fund your next home", "No one in the family plans to live there"],
    consider: ["Moving costs and timing", "Which updates are worth doing first", "Possible taxes on the sale"],
  },
  {
    label: "Option 2",
    title: "Rent it out",
    body: "Keep the home and let it earn income.",
    icon: "key",
    good: ["Family may want the home later", "Rental income fits your plans", "You have help managing it"],
    consider: ["Repairs, tenants, and empty months", "Insurance and property tax changes", "A property manager if you live away"],
  },
  {
    label: "Option 3",
    title: "Stay and adapt",
    body: "Make the home work for the years ahead.",
    icon: "home",
    good: ["The home still fits with a few changes", "You’re close to family and routines you love", "Changes like grab bars or a step-free entry are practical"],
    consider: ["The cost of the changes", "Yard and upkeep over time", "Revisiting the decision as needs change"],
  },
];

const inherited: ChecklistItem[] = [
  {
    title: "Talk with the executor or attorney",
    body: "In Texas, a home may need to go through probate before it can be sold. They’ll tell you who can sign and when.",
  },
  { title: "Secure and insure the home", body: "Change the locks, check the insurance, and don’t leave it sitting unprotected." },
  { title: "Keep the basics running", body: "Utilities, lawn care, and regular checks keep an empty home in good shape." },
  {
    title: "Gather important papers",
    body: "The deed, mortgage statements, tax bills, HOA details, and warranties make every next step easier.",
  },
  { title: "Get a value opinion", body: "A realistic price range helps the family decide whether to sell, rent, or keep it." },
  {
    title: "Decide together",
    body: "When several heirs share a home, a clear plan and regular updates keep everyone on the same page.",
  },
];

const resources: Resource[] = [
  {
    title: "Over-65 and disability exemptions",
    body: "Texas homeowners 65 or older, or with a disability, can apply for an additional homestead exemption and a school tax ceiling. In many cases part of the ceiling can move with you to a new Texas home.",
    href: "https://comptroller.texas.gov/taxes/property-tax/exemptions/",
    source: "comptroller.texas.gov",
  },
  {
    title: "Bexar Appraisal District",
    body: "Apply for homestead exemptions and look up property values for homes in Bexar County. Other counties have their own appraisal districts.",
    href: "https://www.bcad.org/",
    source: "bcad.org",
  },
];

const faqs: Faq[] = [
  {
    q: "How do I know if it’s time to downsize?",
    a: "Common signs: rooms you no longer use, stairs or a yard that have become a chore, upkeep costs that keep rising, or wanting to be closer to family. There’s no right age. We’re happy to talk it through with no obligation to move.",
  },
  {
    q: "Should I buy my next home first or sell first?",
    a: "It depends on your finances and how much uncertainty you’re comfortable with. Selling first means you know your budget; buying first means you only move once. There are in-between options too, like asking the buyer for extra time after closing. We’ll walk through what fits.",
  },
  {
    q: "Can you work with family who live out of town?",
    a: "Yes. We can meet with the whole family by video, send the same updates to everyone, and keep one clear plan so no one is left out.",
  },
  {
    q: "Do I need to fix up the house before selling?",
    a: "Not always. Some homes sell best with a few simple updates; others are better sold as they are. John’s building background helps you decide which repairs are worth the money.",
  },
  {
    q: "What happens to my over-65 tax ceiling if I move?",
    a: "In Texas you can usually carry a portion of your school tax ceiling to a new home in the state. Your county appraisal district can confirm how it works for your move.",
  },
  {
    q: "We inherited a home with siblings. What are our options?",
    a: "You can sell it, keep it as a rental, or one of you can buy out the others. Your attorney handles the legal side; we can give a value opinion and help with whichever path the family chooses.",
  },
];

export default function SeniorTransitionsPage() {
  return (
    <>
      <TopicHero
        eyebrow="Senior living & life transitions"
        headline="Help with the moves that matter most."
        image={site.images.transitions}
        imageAlt="A single-story family home"
        primary={{ href: "/sell#contact", label: "What’s my home worth?" }}
      >
        <p>
          Some of the most important real estate decisions happen during life’s biggest changes. Preparing to retire,
          moving to a smaller home, managing an inherited property, or helping a parent move to a new living arrangement
          can be emotional as well as financial.
        </p>
        <p>
          We simplify the process, explain your options, and help you and your family make informed decisions without
          unnecessary pressure.
        </p>
      </TopicHero>

      <FeatureCards
        className="border-t border-line"
        eyebrow="How we help"
        headline="Every family’s situation is different."
        intro="Whatever is prompting the move, you’ll get honest answers, a clear plan, and a team that listens."
        items={situations}
        columns={4}
      />

      <SplitPoints
        className="bg-cloud"
        eyebrow="Downsizing"
        headline="Downsizing, one step at a time."
        intro="Moving to a smaller home is a big change. Breaking it into steps makes it manageable."
        points={downsizing}
        image={{ src: "/images/portfolio/01.webp", width: 1152, height: 864 }}
        imageAlt="Single-story home with a covered front porch and a large oak tree"
        badge={{ label: "Our promise", text: "Clear options. No pressure. Your pace." }}
      />

      <CompareOptions
        eyebrow="Your options"
        headline="Sell, rent, or stay?"
        intro="There’s no one right answer. Here’s how the three most common choices compare."
        options={options}
        note="General information, not tax, legal, or financial advice. Talk with your tax professional about taxes on a sale or rental income."
      />

      <Checklist
        className="border-t border-line"
        eyebrow="Inherited homes"
        headline="Inherited a home? Start here."
        intro="Losing a loved one is hard enough. These first steps keep the home protected while the family decides."
        items={inherited}
        aside={
          <div className="rounded-xl bg-cloud p-6 text-[15px] leading-relaxed">
            <p className="font-medium text-blue">We work alongside your attorney</p>
            <p className="mt-1.5">
              We don’t give legal or tax advice, but we coordinate with your attorney, executor, or tax professional and
              keep the real estate side simple.
            </p>
          </div>
        }
      />

      <ExpertCallout
        who="both"
        eyebrow="Family-centered"
        headline="One plan the whole family can follow."
        body="John and Irma meet with you, and by video with family who live out of town, so everyone hears the same options and the same timeline."
        points={["Family video calls", "One point of contact", "Regular updates", "No pressure"]}
        cta="Talk to John and Irma"
      />

      <Resources
        eyebrow="Texas property taxes"
        headline="Benefits worth knowing about."
        intro="Texas offers property tax help for older homeowners and homeowners with disabilities. Apply through your county appraisal district."
        items={resources}
      />

      <TopicSteps headline="Working through it together." steps={seniorTransitions.steps} />

      <Faqs
        className="border-t border-line"
        headline="Downsizing and transition questions, answered."
        faqs={faqs}
        note="General information, not legal, tax, or financial advice. Your situation may be different."
      />

      <TopicPosts category="seniors" />

      <InquirySection defaultType="sell" />
    </>
  );
}
