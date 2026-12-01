export const SITE = {
  name: "Shree Vastu Realty Pvt Ltd",
  shortName: "Shree Vastu Realty",
  founder: "Divesh Hindalekar",
  phoneDisplay: "+91 99872 91888",
  phoneShort: "9987291888",
  phoneHref: "tel:+919987291888",
  whatsappNumber: "919987291888",
  address:
    "1st Floor, Bhoomi Icon, near Balaji Movieplex, Sector 9, Kopar Khairane, Navi Mumbai, Maharashtra 400709",
  addressLines: [
    "1st Floor, Bhoomi Icon",
    "near Balaji Movieplex, Sector 9",
    "Kopar Khairane, Navi Mumbai",
    "Maharashtra 400709",
  ],
  mapEmbed:
    "https://www.google.com/maps?q=Bhoomi+Icon+Sector+9+Kopar+Khairane+Navi+Mumbai+400709&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Bhoomi+Icon+Sector+9+Kopar+Khairane+Navi+Mumbai+400709",
} as const;

export const PUNCH_LINES = {
  primary: "Right Property. Right Advice. Right for Life.",
  find: "We Don’t Just Find Properties. We Find What’s Right for You.",
  money: "Your Hard-Earned Money Deserves the Right Address.",
  trust: "Beyond Brokerage. Built on Trust.",
} as const;

export const HEADLINE = "More Than Property Deals. We Build Trust, One Home at a Time.";

export const CATEGORIES = ["New Project", "Resale", "Renting", "Land"] as const;
export type Category = (typeof CATEGORIES)[number];

export const PROPERTY_TYPES = ["Residential", "Commercial"] as const;
export type PropertyType = (typeof PROPERTY_TYPES)[number];

export const LOCATIONS = [
  "Taloja Phase 2",
  "Upper Kharghar",
  "Kharghar",
  "Kopar Khairane",
  "Vashi",
  "Panvel",
  "Dombivli East",
  "Kalyan-Shilphata Road",
  "Ambivali",
] as const;
export type Location = (typeof LOCATIONS)[number];

export const CATEGORY_PATH: Record<Category, "/projects" | "/resale" | "/rent" | "/land"> = {
  "New Project": "/projects",
  Resale: "/resale",
  Renting: "/rent",
  Land: "/land",
};
