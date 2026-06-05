export const BRAND_NAME = "BookingPilot";

export const PORTFOLIO_DOMAINS = [
  {
    name: "bookingpilot.ai",
    tld: ".ai",
    highlight: "Flagship — AI & global tech positioning",
    featured: true,
  },
  {
    name: "bookingpilot.ca",
    tld: ".ca",
    highlight: "Canada market ready",
    featured: false,
  },
  {
    name: "bookingpilot.co",
    tld: ".co",
    highlight: "Short, startup-friendly global TLD",
    featured: false,
  },
  {
    name: "bookingpilot.in",
    tld: ".in",
    highlight: "India market ready",
    featured: false,
  },
  {
    name: "bookingpilot.us",
    tld: ".us",
    highlight: "United States market ready",
    featured: false,
  },
] as const;

export const PACKAGE_PRICE_USD = 2000;

export const OWNER_EMAILS = [
  "singh.rohit9986@gmail.com",
  "bookingcopilot@gmail.com",
];

export type PurchaseIntent = "package" | "individual" | "offer";
export type InquiryType = "enquiry" | "offer";
