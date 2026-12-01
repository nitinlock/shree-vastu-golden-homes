import { createFileRoute } from "@tanstack/react-router";

import officeImg from "@/assets/img/office.jpg";
import { EmptyResults, FilterBar, FilterSelect } from "@/components/site/FilterSelect";
import { ListingCard } from "@/components/site/ListingCard";
import { PageHero } from "@/components/site/Section";
import { RENTALS } from "@/data/listings";
import { applyFilters, pickStrings, withinBudget } from "@/lib/filters";
import { formatINR } from "@/lib/format";
import { PROPERTY_TYPES } from "@/lib/site";

type RentSearch = { type?: string; location?: string; config?: string; budget?: string; furnishing?: string };
const KEYS = ["type", "location", "config", "budget", "furnishing"] as const;

const BUDGETS = [
  { value: "0-25000", label: "Under ₹25,000" },
  { value: "25000-50000", label: "₹25,000 – ₹50,000" },
  { value: "50000-100000", label: "₹50,000 – ₹1 L" },
  { value: "100000-", label: "Above ₹1 L" },
];

export const Route = createFileRoute("/rent")({
  validateSearch: (search: Record<string, unknown>): RentSearch => pickStrings(search, KEYS),
  head: () => ({
    meta: [
      { title: "Flats, Offices & Shops for Rent in Navi Mumbai | Shree Vastu Realty" },
      { name: "description", content: "Furnished and semi-furnished flats, IT and corporate offices, and retail shops for rent in Vashi, Kopar Khairane, Kharghar and Taloja." },
      { property: "og:title", content: "Rental Properties | Shree Vastu Realty" },
      { property: "og:description", content: "Residential and commercial rentals with clear rent and deposit." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/rent" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/rent" }],
  }),
  component: RentPage,
});

const LOCS = Array.from(new Set(RENTALS.map((l) => l.location)));

function RentPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const results = applyFilters(RENTALS, {
    type: search.type,
    location: search.location,
    config: search.config,
    furnishing: search.furnishing,
  }).filter((l) => withinBudget(l.rent, search.budget));

  function update(key: keyof RentSearch, value: string | undefined) {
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
      <PageHero image={officeImg} eyebrow="Rental properties" title="Rent right — homes, offices and shops." intro="Furnished and semi-furnished flats, IT and corporate offices, and retail shops — with clear rent, deposit and paperwork." />
      <section className="py-16 sm:py-20">
        <div className="container-site">
          <FilterBar count={results.length} onReset={() => void navigate({ to: ".", search: {}, replace: true })}>
            <FilterSelect label="Property type" value={search.type} options={PROPERTY_TYPES} onChange={(v) => update("type", v)} allLabel="Residential & Commercial" />
            <FilterSelect label="Location" value={search.location} options={LOCS} onChange={(v) => update("location", v)} allLabel="All locations" />
            <FilterSelect label="BHK / Unit" value={search.config} options={["1 BHK", "2 BHK", "3 BHK", "Office", "Shop"]} onChange={(v) => update("config", v)} allLabel="Any" />
            <FilterSelect label="Monthly rent" value={search.budget} options={BUDGETS} onChange={(v) => update("budget", v)} allLabel="Any rent" />
            <FilterSelect label="Furnishing" value={search.furnishing} options={["Furnished", "Semi-furnished", "Unfurnished"]} onChange={(v) => update("furnishing", v)} allLabel="Any" />
          </FilterBar>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {results.map((l) => (
              <ListingCard
                key={l.id}
                image={l.image}
                title={l.title}
                location={l.location}
                tag={`${l.type} · ${l.config}`}
                price={
                  <p className="text-sm text-muted-foreground">
                    <span className="font-serif text-2xl font-semibold text-primary">{formatINR(l.rent)}</span> / month
                  </p>
                }
                meta={[
                  { label: "Deposit", value: formatINR(l.deposit) },
                  { label: "Area", value: `${l.area.toLocaleString("en-IN")} sq.ft` },
                  { label: "Furnishing", value: l.furnishing },
                ]}
                cta="Get Instant Callback"
                purpose="get a callback about this rental"
              />
            ))}
          </div>
          {results.length === 0 && <div className="mt-10"><EmptyResults /></div>}
        </div>
      </section>
    </>
  );
}
