import { SITE } from "./site";

export type EnquiryDetails = {
  name: string;
  phone: string;
  purpose?: string;
  category?: string;
  propertyType?: string;
  location?: string;
  project?: string;
  visitDate?: string;
  message?: string;
};

const LABELS: [keyof EnquiryDetails, string][] = [
  ["name", "Name"],
  ["phone", "Phone"],
  ["project", "Property"],
  ["category", "Looking for"],
  ["propertyType", "Type"],
  ["location", "Preferred location"],
  ["visitDate", "Preferred visit date"],
  ["message", "Message"],
];

/** Builds the WhatsApp text for an enquiry, skipping empty fields. */
export function buildEnquiryMessage(details: EnquiryDetails): string {
  const heading = `Hello Shree Vastu Realty, I'd like to ${details.purpose ?? "enquire about a property"}.`;
  const lines = LABELS.flatMap(([key, label]) => {
    const value = details[key]?.trim();
    return value ? [`${label}: ${value}`] : [];
  });
  return [heading, "", ...lines].join("\n");
}

export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** Accepts Indian mobile numbers with optional +91 / 0 prefix and spaces or dashes. */
export function isValidIndianPhone(value: string): boolean {
  const digits = value.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits);
}
