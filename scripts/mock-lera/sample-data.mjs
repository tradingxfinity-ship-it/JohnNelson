/**
 * Made-up sample listings for the mock LERA feed (scripts/mock-lera/server.mjs).
 * Not real MLS data: addresses, prices, agents and offices are invented.
 * Deterministic, so test results are repeatable.
 */

// [City as an MLS might record it, ZIP, lat, lng]
const PLACES = [
  ["San Antonio", "78258", 29.63, -98.47], // Stone Oak ZIP
  ["San Antonio", "78260", 29.69, -98.48], // Stone Oak ZIP
  ["San Antonio", "78249", 29.56, -98.61],
  ["San Antonio", "78209", 29.49, -98.46], // Alamo Heights ZIP, San Antonio city
  ["Alamo Heights", "78209", 29.48, -98.47],
  ["Helotes", "78023", 29.58, -98.69],
  ["Boerne", "78006", 29.79, -98.73],
  ["Boerne", "78015", 29.74, -98.65],
  ["Canyon Lake", "78133", 29.87, -98.26],
  ["Schertz", "78154", 29.55, -98.27],
  ["Cibolo", "78108", 29.56, -98.23],
  ["New Braunfels", "78130", 29.70, -98.12],
  ["Seguin", "78155", 29.57, -97.96],
  ["Saint Hedwig", "78152", 29.41, -98.20], // alternate spelling of St. Hedwig
  ["St. Hedwig", "78152", 29.41, -98.20],
  ["LaCoste", "78039", 29.31, -98.81], // alternate spelling of La Coste
  ["Lytle", "78052", 29.23, -98.80],
  ["Fair Oaks Ranch", "78015", 29.75, -98.64],
  ["Floresville", "78114", 29.13, -98.16],
  ["Kerrville", "78028", 30.05, -99.14],
];

const STREETS = ["Oak Bend", "Cypress Trail", "Mesquite Run", "Bluebonnet Way", "Hill Country Dr", "Limestone Ct", "Pecan Grove", "Sunset Ridge"];
const STATUSES = [
  "Active", "Active", "Active", "Active", "ActiveUnderContract", "Active Under Contract",
  "Pending", "Expired", "Withdrawn", "Closed", "Canceled",
];
const TYPES = ["Residential", "Residential", "Residential", "Land", "Residential Lease", "Residential Income"];
const OFFICES = [
  ["GISR", "Get It Sold Realty", "(210) 555-0100"], // matches LERA_OFFICE_MLS_ID=GISR in local tests
  ["OFC2", "Sample Realty Group", "(210) 555-0142"],
  ["OFC3", "Example Homes LLC", "(830) 555-0177"],
];

// Simple seeded random so the data is the same every run
let seed = 42;
const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const pick = (a) => a[Math.floor(rand() * a.length)];

export const listings = Array.from({ length: 90 }, (_, i) => {
  const [City, PostalCode, lat, lng] = PLACES[i % PLACES.length];
  const PropertyType = pick(TYPES);
  const land = PropertyType === "Land";
  const lease = PropertyType === "Residential Lease";
  const [ListOfficeMlsId, ListOfficeName, ListOfficePhone] = i % 9 === 0 ? OFFICES[0] : pick(OFFICES.slice(1));
  const day = String((i % 28) + 1).padStart(2, "0");
  const month = String((i % 11) + 1).padStart(2, "0");
  const photos = land ? 1 : 3;
  return {
    ListingKey: `MOCK${1000 + i}`,
    ListingId: String(1800000 + i),
    StandardStatus: STATUSES[i % STATUSES.length],
    ListPrice: lease ? 1500 + Math.round(rand() * 30) * 100 : land ? 60000 + Math.round(rand() * 40) * 10000 : 220000 + Math.round(rand() * 120) * 10000,
    UnparsedAddress: `${100 + i * 7} ${pick(STREETS)}`,
    City,
    StateOrProvince: "TX",
    PostalCode,
    PropertyType,
    BedroomsTotal: land ? null : 2 + Math.floor(rand() * 4),
    BathroomsTotalInteger: land ? null : 1 + Math.floor(rand() * 4),
    LivingArea: land ? null : 1200 + Math.round(rand() * 35) * 100,
    LotSizeAcres: Math.round((land ? 1 + rand() * 40 : 0.1 + rand() * 2) * 100) / 100,
    YearBuilt: land ? null : 1965 + Math.floor(rand() * 60),
    Latitude: Math.round((lat + (rand() - 0.5) * 0.04) * 1e5) / 1e5,
    Longitude: Math.round((lng + (rand() - 0.5) * 0.04) * 1e5) / 1e5,
    PublicRemarks: "Sample listing for local testing. Not a real property.",
    ListAgentFullName: `Sample Agent ${(i % 12) + 1}`,
    ListOfficeName,
    ListOfficePhone,
    ListOfficeMlsId,
    OnMarketDate: `2026-${month}-${day}`,
    ModificationTimestamp: `2026-${month}-${day}T12:00:00Z`,
    // Every 13th seller opted out of internet display; every 10th hid the address
    InternetEntireListingDisplayYN: i % 13 === 5 ? false : true,
    InternetAddressDisplayYN: i % 10 === 3 ? false : true,
    Media: Array.from({ length: photos }, (_, n) => ({
      MediaURL: `http://localhost:${process.env.SITE_PORT ?? 3101}/images/portfolio/${String(((i + n) % 40) + 1).padStart(2, "0")}.webp`,
      Order: photos - n, // deliberately reversed, so the site has to sort them
      ImageWidth: 1200,
      ImageHeight: 800,
    })),
  };
});
