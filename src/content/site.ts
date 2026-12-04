import { specialties } from "./services";
/**
 * Editable site content for Get It Sold Realty.
 *
 * Figures, headlines, contact details, and image paths live here so they can
 * be updated without touching page layouts. Image paths point to files in
 * /public. Set an image to `null` to show the neutral placeholder instead.
 */

export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
} | null;

export const site = {
  name: "Get It Sold Realty",
  shortName: "Get It Sold",
  team: "John and Irma Nelson",
  city: "San Antonio",

  /**
   * Logo file in /public (cropped from Nelson_Team_Logo_White_Background.png).
   * It has a white background, so on dark areas it sits on a white plate.
   * Set to null to fall back to the text wordmark.
   */
  logo: { src: "/images/logo.png", alt: "Get It Sold Realty, The Nelson Team", width: 1320, height: 966 } as SiteImage,

  hero: {
    eyebrow: "The Nelson Team · A Legacy of Service",
    heading: "Your Home. Your Future. Our Commitment.",
    body: "Helping San Antonio families buy, sell, build, and move forward with confidence.",
  },

  stats: [
    { value: "290+", label: "homes sold" },
    { value: "$100M+", label: "in real estate sales" },
    { value: "40+", label: "years of combined experience" },
  ],

  zillow: {
    rating: "5.0",
    reviewCount: "101",
    /** Team’s Zillow profile. Shows the “Read reviews on Zillow” link when set. */
    profileUrl: "https://www.zillow.com/profile/getitsoldsa" as string | null,
    /** Reviews by type of help, from the Zillow profile's review filters (November 2026). */
    breakdown: [
      { label: "Helped them sell", count: 54 },
      { label: "Helped them buy", count: 38 },
      { label: "Helped them buy and sell", count: 8 },
      { label: "Helped them rent", count: 1 },
    ],
    /** What clients rate agents on in Zillow reviews. */
    ratedOn: ["Local knowledge", "Process expertise", "Responsiveness", "Negotiation skills"],
    /** The most recent reviews: rating, date, and the help described on Zillow (no review text). */
    recentReviews: [
      { date: "Mar 2023", rating: 5, kind: "Sold", description: "Sold a home in 2023" },
      { date: "Apr 2022", rating: 5, kind: "Rented", description: "Rented a single-family home in Maverick Creek, San Antonio" },
      { date: "Oct 2021", rating: 5, kind: "Bought", description: "Bought a home in 2021 in 78253" },
      { date: "Oct 2021", rating: 5, kind: "Bought", description: "Bought a single-family home in San Antonio" },
      { date: "May 2021", rating: 5, kind: "Sold", description: "Sold a single-family home in Schertz" },
      { date: "Apr 2021", rating: 5, kind: "Sold", description: "Sold a single-family home in San Antonio" },
      { date: "Mar 2021", rating: 5, kind: "Sold", description: "Sold a single-family home in San Antonio" },
      { date: "Feb 2021", rating: 5, kind: "Bought", description: "Bought a single-family home in San Antonio" },
      { date: "Feb 2021", rating: 5, kind: "Bought", description: "Bought a single-family home in San Antonio" },
      { date: "Feb 2021", rating: 5, kind: "Sold", description: "Sold a single-family home in San Antonio" },
    ],
    /**
     * Only add testimonials the client has supplied word for word.
     * Example: { quote: "…", name: "First L.", context: "Sold in 2025" }
     */
    testimonials: [] as { quote: string; name: string; context?: string }[],
  },

  /** Communities listed as service areas on the team’s Zillow profile. */
  serviceAreas: [
    "San Antonio",
    "Stone Oak",
    "Alamo Heights",
    "Shavano Park",
    "Castle Hills",
    "Helotes",
    "Boerne",
    "Schertz",
    "Cibolo",
    "Seguin",
    "Lytle",
  ],

  languages: ["English", "Spanish"],

  /**
   * Current listings, from the team’s Zillow profile (November 2026).
   * Update or remove these as homes sell. An empty list hides the section.
   */
  listingsAsOf: "November 2026",
  listings: [
    {
      address: "12107 Carson Cove",
      url: "https://www.zillow.com/homedetails/12107-Carson-Cv-San-Antonio-TX-78253/83994143_zpid/",
      city: "San Antonio, TX 78253",
      price: "$332,500",
      type: "House",
      details: ["3 bd", "2 ba", "2,142 sqft"],
      highlight: "Private backyard",
      /** Approximate map position */
      lat: 29.46,
      lng: -98.73,
      image: {
        src: "/images/carson-cove.webp",
        alt: "Brick single-story home with an arched entry and two-car garage at 12107 Carson Cove",
        width: 1536,
        height: 1080,
      },
    },
    {
      address: "2210 Knights Wood",
      url: "https://www.zillow.com/homedetails/2210-Knights-Wood-San-Antonio-TX-78231/26431190_zpid/",
      city: "San Antonio, TX 78231",
      price: "$285,000",
      type: "House",
      details: ["2 bd", "1 ba", "1,097 sqft"],
      highlight: "Cozy fireplace",
      /** Approximate map position */
      lat: 29.5679,
      lng: -98.5305,
      image: {
        src: "/images/knights-wood.webp",
        alt: "White cottage-style home with a metal roof under a large oak at 2210 Knights Wood",
        width: 1535,
        height: 1024,
      },
    },
    {
      address: "1645 Whispering Hills, Lot 67",
      url: "https://www.zillow.com/homedetails/1645-Whispering-Hills-Dr-67-Canyon-Lake-TX-78133/344625656_zpid/",
      city: "Canyon Lake, TX 78133",
      price: "$69,000",
      type: "Lot",
      details: ["Land"],
      highlight: "Scenic Hill Country views",
      /** Approximate map position */
      lat: 29.85,
      lng: -98.28,
      image: {
        src: "/images/whispering-hills-lot.webp",
        alt: "Wooded Hill Country lot with cedar trees and tall grass at 1645 Whispering Hills",
        width: 1080,
        height: 1152,
      },
    },
  ] as {
    address: string;
    /** Listing page on Zillow */
    url?: string;
    city: string;
    price: string;
    type: string;
    details: string[];
    highlight: string;
    lat?: number;
    lng?: number;
    image: NonNullable<SiteImage>;
  }[],

  contact: {
    phoneDisplay: "(210) 870-7340",
    phoneHref: "tel:+12108707340",
    email: "getitsoldsa@gmail.com",
    /** Irma's direct line (from John, December 2026) */
    irmaPhoneDisplay: "(210) 685-7684",
    irmaPhoneHref: "tel:+12106857684",
    addressLines: ["14439 NW Military Hwy, Suite 108-478", "San Antonio, TX 78231"],
  },

  /**
   * Brokerage and license details, shown in the footer and on listing pages.
   * John left Real Broker (November 2026); Get It Sold Realty is the brokerage
   * and John its broker/owner. License 600636 is John's own license; if the
   * brokerage firm has a separate TREC license number, add it as firmLicense.
   */
  brokerage: {
    team: "The Nelson Team",
    name: "Get It Sold Realty",
    agent: "John Nelson",
    agentTitle: "Broker/Owner",
    license: "600636",
    firmLicense: null as string | null,
    /**
     * Notices Texas (TREC) requires agent websites to link in the footer.
     * Replace the brokerage services link with Get It Sold Realty's filled-in
     * IABS form once you have it, e.g. /docs/iabs.pdf.
     */
    trecNotices: [
      { label: "Texas Real Estate Commission Information About Brokerage Services", short: "Information About Brokerage Services", href: "https://www.trec.texas.gov/forms/information-about-brokerage-services" },
      { label: "Texas Real Estate Commission Consumer Protection Notice", short: "TREC Consumer Protection Notice", href: "https://www.trec.texas.gov/forms/consumer-protection-notice" },
    ],
  },

  images: {
    /** Interior photos beside the “How can we help you move?” list. */
    services: [
      { src: "/images/dining-room-green-wall.webp", alt: "Dining room with a green paneled wall and wood table", width: 768, height: 576 },
      { src: "/images/vintage-tile-bathroom.webp", alt: "Bathroom with vintage green tile and arched mirrors", width: 768, height: 576 },
      { src: "/images/living-room-beamed-ceiling.webp", alt: "Living room with a beamed vaulted ceiling", width: 768, height: 576 },
      { src: "/images/kitchen-tile-floor.webp", alt: "Bright kitchen with white cabinets and tile floor", width: 768, height: 576 },
    ] as NonNullable<SiteImage>[],
    /** Arch-topped photo in the military families section. */
    military: {
      src: "/images/ranch-home-oak-tree.webp",
      alt: "Brick ranch home under a large live oak tree",
      width: 1536,
      height: 1080,
    } as SiteImage,
    /** Photo beside the homepage life-transitions section and on the Senior Transitions page. */
    transitions: {
      src: "/images/sold/san-antonio-78213/01.webp",
      alt: "Single-story brick home under a large oak tree, sold by the team",
      width: 1152,
      height: 864,
    } as SiteImage,
    /** Darkened background photo behind the homepage contact form. */
    contact: {
      src: "/images/sold/san-antonio-78248/01.webp",
      alt: "",
      width: 1152,
      height: 864,
    } as SiteImage,
    /** Portrait of John and Irma beside “Meet the team” on the homepage. */
    team: {
      src: "/images/irma-john-portrait.jpg",
      alt: "John and Irma Nelson",
      width: 800,
      height: 639,
    } as SiteImage,
    /** Supporting property photos for the service pages. */
    buy: {
      src: "/images/stone-home-exterior.webp",
      alt: "Stone two-story home with a two-car garage under shade trees",
      width: 1535,
      height: 1025,
    } as SiteImage,
    sell: {
      src: "/images/living-room-fireplace.webp",
      alt: "Staged living room with a brick fireplace and dark wood floors",
      width: 768,
      height: 576,
    } as SiteImage,
    rent: {
      src: "/images/two-story-home-exterior.webp",
      alt: "Two-story brick and siding home with a front porch and driveway",
      width: 768,
      height: 576,
    } as SiteImage,
  },
};

export type NavLink = { href: string; label: string };
export type NavGroup = { label: string; children: (NavLink & { blurb?: string })[] };

/** Main menu. "Who we help" opens a dropdown of the specialty pages. */
export const navLinks: (NavLink | NavGroup)[] = [
  { href: "/homes", label: "Search homes" },
  { href: "/buy", label: "Buy" },
  { href: "/sell", label: "Sell" },
  { label: "Who we help", children: specialties },
  { href: "/areas", label: "Explore Communities" },
  { href: "/listings", label: "Our listings" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

/** Footer links that aren't in the main menu. */
export const footerExtraLinks: NavLink[] = [{ href: "/rent", label: "Rentals" }];

export const CONTACT_HREF = "/#contact";
