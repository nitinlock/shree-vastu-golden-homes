export type Filters = Record<string, string | undefined>;

/**
 * Keeps items whose field equals each active filter value. A filter that is
 * empty or "all" is ignored. Array fields match when they contain the value.
 */
export function applyFilters<T extends Record<string, unknown>>(
  items: T[],
  filters: Partial<Record<keyof T, string | undefined>>,
): T[] {
  const active = Object.entries(filters).filter(
    (entry): entry is [string, string] => typeof entry[1] === "string" && entry[1] !== "" && entry[1] !== "all",
  );
  return items.filter((item) =>
    active.every(([key, value]) => {
      const field = item[key];
      return Array.isArray(field) ? field.includes(value) : field === value;
    }),
  );
}

/** Budget bands, upper bound inclusive. */
export function withinBudget(amount: number, band: string | undefined): boolean {
  if (!band || band === "all") return true;
  const [minRaw = "", maxRaw = ""] = band.split("-");
  const min = minRaw === "" ? 0 : Number(minRaw);
  if (Number.isNaN(min) || amount < min) return Number.isNaN(min);
  if (maxRaw === "") return true;
  const max = Number(maxRaw);
  return Number.isNaN(max) || amount <= max;
}

/** Reads string-valued search params, dropping anything else. */
export function pickStrings(search: Record<string, unknown>, keys: readonly string[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const key of keys) {
    const value = search[key];
    if (typeof value === "string" && value !== "") out[key] = value;
  }
  return out;
}
