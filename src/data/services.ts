import { ClipboardList, Compass, FileCheck2, Home, KeyRound, Landmark, type LucideIcon } from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: LucideIcon;
  points: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "requirements",
    title: "Understanding Your Requirements",
    short: "We start with you — your budget, lifestyle, family needs and future plans — before we show a single property.",
    icon: ClipboardList,
    points: [
      "One-on-one consultation on budget, location and timelines",
      "Clarity on end-use: self-use, upgrade, rental income or investment",
      "Honest advice on what fits — and what doesn't",
    ],
  },
  {
    slug: "selection",
    title: "Property Selection",
    short: "A shortlist of residential and commercial options across Navi Mumbai & Mumbai that genuinely make sense for you.",
    icon: Home,
    points: [
      "New projects, resale, rentals and land in one place",
      "Homes, offices, shops and plots across Navi Mumbai & MMR",
      "Accompanied site visits with comparisons you can trust",
    ],
  },
  {
    slug: "vastu",
    title: "Vastu Consultation",
    short: "Every property is checked for Vastu alignment, so your home brings peace of mind along with value.",
    icon: Compass,
    points: [
      "Entrance direction, kitchen and master bedroom placement",
      "Natural light, cross-ventilation and room proportions",
      "Practical guidance for your chosen unit",
    ],
  },
  {
    slug: "home-loan",
    title: "Home Loan Assistance",
    short: "Help choosing the right lender and smooth paperwork, from eligibility to disbursement.",
    icon: Landmark,
    points: [
      "Eligibility check and lender comparison",
      "Document checklist and application support",
      "Coordination through sanction and disbursement",
    ],
  },
  {
    slug: "legal",
    title: "Legal Verification",
    short: "We deal only in legally approved properties — title, approvals and registration checked before you commit.",
    icon: FileCheck2,
    points: [
      "MahaRERA registration and clear title checks",
      "OC / CC and approved plan verification",
      "Agreement review and registration support",
    ],
  },
  {
    slug: "possession",
    title: "Possession Assistance",
    short: "We stay with you after the deal — through handover, society formalities and moving in.",
    icon: KeyRound,
    points: [
      "Snag inspection before handover",
      "Possession letter, society and utility transfers",
      "A relationship that continues after you move in",
    ],
  },
];
