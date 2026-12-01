import { describe, expect, it } from "vitest";

import { applyFilters, withinBudget } from "@/lib/filters";
import { formatINR } from "@/lib/format";
import { buildEnquiryMessage, isValidIndianPhone, whatsappUrl } from "@/lib/whatsapp";
import { PROJECTS } from "@/data/projects";

describe("WhatsApp enquiries", () => {
  it("send to 9987291888", () => {
    expect(whatsappUrl()).toBe("https://wa.me/919987291888");
  });

  it("include the visitor's details and skip empty fields", () => {
    const text = buildEnquiryMessage({ name: "Asha", phone: "9876543210", project: "SM Elite", location: "" });
    expect(text).toContain("Name: Asha");
    expect(text).toContain("Phone: 9876543210");
    expect(text).toContain("Property: SM Elite");
    expect(text).not.toContain("Preferred location");
  });

  it("accept Indian mobile numbers and reject others", () => {
    expect(isValidIndianPhone("+91 98765 43210")).toBe(true);
    expect(isValidIndianPhone("09876543210")).toBe(true);
    expect(isValidIndianPhone("12345")).toBe(false);
    expect(isValidIndianPhone("5876543210")).toBe(false);
  });
});

describe("prices", () => {
  it("show lakhs and crores", () => {
    expect(formatINR(38_50_000)).toBe("₹38.5 L");
    expect(formatINR(2_65_00_000)).toBe("₹2.65 Cr");
    expect(formatINR(42_000)).toBe("₹42,000");
  });
});

describe("filters", () => {
  it("find projects by configuration and location", () => {
    const threeBhk = applyFilters(PROJECTS, { configurations: "3 BHK" });
    expect(threeBhk.map((p) => p.slug)).toEqual(["sm-elite"]);
    const upper = applyFilters(PROJECTS, { location: "Upper Kharghar", types: "Residential" });
    expect(upper).toHaveLength(2);
  });

  it("ignore 'all' and keep budget bands inclusive", () => {
    expect(applyFilters(PROJECTS, { location: "all" })).toHaveLength(PROJECTS.length);
    expect(withinBudget(50_00_000, "0-5000000")).toBe(true);
    expect(withinBudget(50_00_001, "0-5000000")).toBe(false);
    expect(withinBudget(9_00_00_000, "20000000-")).toBe(true);
  });
});
