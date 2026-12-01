import { createFileRoute } from "@tanstack/react-router";

import interiorImg from "@/assets/img/interior.jpg";
import { EmptyResults, FilterBar, FilterSelect } from "@/components/site/FilterSelect";
import { ListingCard } from "@/components/site/ListingCard";
import { PageHero } from "@/components/site/Section";
import { RESALE } from "@/data/listings";
import { applyFilters, pickStrings, withinBudget } from "@/lib/filters";
import { formatINR } from "@/lib/format";
import { PROPERTY_TYPES } from "@/lib/site";

type ResaleSearch = { type?: string; location?: string; config?: string; budget?: string; facing?: string };
const KEYS = ["type", "location", "config", "budget", "facing"] as const;

const BUDGETS = [
  { value: "0-5000000", label: "Under ₹50 L" },
  { value: "5000000-10000000", label: "₹50 L – ₹1 Cr" },
  { value: "10000000-20000000", label: "₹1 Cr – ₹2 Cr" },
  { value: "20000000-", label: "Above ₹2 Cr" },
];

export const Route = createFileRoute("/resale")({
  validateSearch: (search: Record<string, unknown>): ResaleSearch => pickStrings(search, KEYS),
  head: () => ({
    meta: [
      { title: "Resale Flats, Offices & Shops in Navi Mumbai | Shree Vastu Realty" },
      { name: "description", content: "Curated, Vastu-checked resale 1/2/3 BHK flats, offices and shops in Kopar Khairane, Vashi, Kharghar, Taloja and Mumbai." },
      { property: "og:title", content: "Resale Properties | Shree Vastu Realty" },
      { property: "og:description", content: "Ready-to-move homes and commercial spaces, legally verified." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/resale" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/resale" }],
  }),
  component: ResalePage,
});

const LOCS = Array.from(new Set(RESALE.map((l) => l.location)));
const CONFIGS = ["1 BHK", "2 BHK", "3 BHK", "Office", "Shop"];

function ResalePage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const results = applyFilters(RESALE, {
    type: search.type,
    location: search.location,
    config: search.config,
    facing: search.facing,
  }).filter((l) => withinBudget(l.price, search.budget));

  function update(key: keyof ResaleSearch, value: string | undefined) {
    void navigate({
      to: ".",
      replace: true,
      search: (prev) => {
        const next = { ...prev };
        if (value) next[key] = value;
        else delete next[key];
        return next;
      },
    });
  }

  return (
    <>
      <PageHero image={interiorImg} eyebrow="Resale properties" title="Ready homes and offices, checked twice." intro="Curated resale flats, offices and shops across Kopar Khairane, Vashi, Kharghar, Taloja and Mumbai — every one Vastu-checked and legally verified." />
      <section className="py-16 sm:py-20">
        <div className="container-site">
          <FilterBar count={results.length} onReset={() => void navigate({ to: ".", search: {}, replace: true })}>
            <FilterSelect label="Property type" value={search.type} options={PROPERTY_TYPES} onChange={(v) => update("type", v)} allLabel="Residential & Commercial" />
            <FilterSelect label="Location" value={search.location} options={LOCS} onChange={(v) => update("location", v)} allLabel="All locations" />
            <FilterSelect label="BHK / Unit" value={search.config} options={CONFIGS} onChange={(v) => update("config", v)} allLabel="Any" />
            <FilterSelect label="Budget" value={search.budget} options={BUDGETS} onChange={(v) => update("budget", v)} allLabel="Any budget" />
            <FilterSelect label="Vastu: entrance facing" value={search.facing} options={["East", "North", "North-East"]} onChange={(v) => update("facing", v)} allLabel="Any Vastu-compliant" />
          </FilterBar>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {results.map((l) => (
              <ListingCard
                key={l.id}
                image={l.image}
                title={l.title}
                location={l.location}
                tag={`${l.type} · ${l.config}`}
                price={<p className="font-serif text-2xl font-semibold text-primary">{formatINR(l.price)}</p>}
                meta={[
                  { label: "Area", value: `${l.area.toLocaleString("en-IN")} sq.ft` },
                  { label: "Floor", value: l.floor },
                  { label: "Entrance", value: l.facing },
                ]}
                badges={["Vastu-compliant", "Legally verified"]}
                cta="Enquire Now"
                purpose="enquire about this resale property"
              />
            ))}
          </div>
          {results.length === 0 && <div className="mt-10"><EmptyResults /></div>}
        </div>
      </section>
    </>
  );
}
