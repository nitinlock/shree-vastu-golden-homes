import { createFileRoute } from "@tanstack/react-router";

import landImg from "@/assets/img/land.jpg";
import { EmptyResults, FilterBar, FilterSelect } from "@/components/site/FilterSelect";
import { ListingCard } from "@/components/site/ListingCard";
import { PageHero } from "@/components/site/Section";
import { LAND } from "@/data/listings";
import { applyFilters, pickStrings, withinBudget } from "@/lib/filters";
import { formatINR } from "@/lib/format";
import { PROPERTY_TYPES } from "@/lib/site";

type LandSearch = { type?: string; location?: string; use?: string; budget?: string };
const KEYS = ["type", "location", "use", "budget"] as const;

const BUDGETS = [
  { value: "0-5000000", label: "Under ₹50 L" },
  { value: "5000000-20000000", label: "₹50 L – ₹2 Cr" },
  { value: "20000000-", label: "Above ₹2 Cr" },
];

export const Route = createFileRoute("/land")({
  validateSearch: (search: Record<string, unknown>): LandSearch => pickStrings(search, KEYS),
  head: () => ({
    meta: [
      { title: "Clear-Title Land & Plots in Navi Mumbai, Panvel & MMR | Shree Vastu Realty" },
      { name: "description", content: "Legally verified residential plots, commercial land parcels and investment land across Navi Mumbai, Panvel and the MMR." },
      { property: "og:title", content: "Land & Plots | Shree Vastu Realty" },
      { property: "og:description", content: "Clear-title plots and land parcels with legal verification." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/land" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/land" }],
  }),
  component: LandPage,
});

const LOCS = Array.from(new Set(LAND.map((l) => l.location)));

function LandPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const results = applyFilters(LAND, {
    type: search.type,
    location: search.location,
    use: search.use,
  }).filter((l) => withinBudget(l.price, search.budget));

  function update(key: keyof LandSearch, value: string | undefined) {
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
      <PageHero image={landImg} eyebrow="Land & plots" title="Land with a clean history and a clear future." intro="Clear-title residential plots, commercial land parcels and long-term investment land across Navi Mumbai, Panvel and the MMR." />
      <section className="py-16 sm:py-20">
        <div className="container-site">
          <FilterBar count={results.length} onReset={() => void navigate({ to: ".", search: {}, replace: true })}>
            <FilterSelect label="Property type" value={search.type} options={PROPERTY_TYPES} onChange={(v) => update("type", v)} allLabel="Residential & Commercial" />
            <FilterSelect label="Location" value={search.location} options={LOCS} onChange={(v) => update("location", v)} allLabel="All locations" />
            <FilterSelect label="Land use" value={search.use} options={["Residential Plot", "Commercial Land", "Investment Land"]} onChange={(v) => update("use", v)} allLabel="Any" />
            <FilterSelect label="Budget" value={search.budget} options={BUDGETS} onChange={(v) => update("budget", v)} allLabel="Any budget" />
          </FilterBar>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {results.map((l) => (
              <ListingCard
                key={l.id}
                image={l.image}
                title={l.title}
                location={l.location}
                tag={l.use}
                price={<p className="font-serif text-2xl font-semibold text-primary">{formatINR(l.price)}</p>}
                meta={[
                  { label: "Plot size", value: l.area },
                  { label: "Type", value: l.type },
                  { label: "Title", value: "Clear" },
                ]}
                badges={l.verified}
                cta="Enquire About This Land"
                purpose="enquire about this land"
              />
            ))}
          </div>
          {results.length === 0 && <div className="mt-10"><EmptyResults /></div>}
        </div>
      </section>
    </>
  );
}
