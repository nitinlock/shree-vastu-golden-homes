import { createFileRoute } from "@tanstack/react-router";

import heroImg from "@/assets/img/majestic-dream-kohinoor.jpg";
import { EmptyResults, FilterBar, FilterSelect } from "@/components/site/FilterSelect";
import { PageHero } from "@/components/site/Section";
import { ProjectCard } from "@/components/site/ProjectCard";
import { CONFIGURATIONS, PROJECTS } from "@/data/projects";
import { applyFilters, pickStrings } from "@/lib/filters";
import { PROPERTY_TYPES } from "@/lib/site";

type ProjectSearch = { location?: string; type?: string; config?: string };
const KEYS = ["location", "type", "config"] as const;

export const Route = createFileRoute("/projects/")({
  validateSearch: (search: Record<string, unknown>): ProjectSearch => pickStrings(search, KEYS),
  head: () => ({
    meta: [
      { title: "New & Running Projects in Navi Mumbai | Shree Vastu Realty" },
      { name: "description", content: "Browse MahaRERA-registered new projects in Taloja, Upper Kharghar and Dombivli — 1, 2 & 3 BHK homes and commercial shops." },
      { property: "og:title", content: "New & Running Projects | Shree Vastu Realty" },
      { property: "og:description", content: "Vastu-compliant 1, 2 & 3 BHK homes and shops across Navi Mumbai & MMR." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/projects" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

const PROJECT_LOCATIONS = Array.from(new Set(PROJECTS.map((p) => p.location)));

function ProjectsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const results = applyFilters(PROJECTS, {
    location: search.location,
    types: search.type,
    configurations: search.config,
  });

  function update(key: keyof ProjectSearch, value: string | undefined) {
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
      <PageHero image={heroImg} eyebrow="New & running projects" title="Projects we'd recommend to our own family." intro="MahaRERA-registered and clear-title developments across Navi Mumbai and the Mumbai Metropolitan Region." />
      <section className="py-16 sm:py-20">
        <div className="container-site">
          <FilterBar count={results.length} onReset={() => void navigate({ to: ".", search: {}, replace: true })}>
            <FilterSelect label="Location" value={search.location} options={PROJECT_LOCATIONS} onChange={(v) => update("location", v)} allLabel="All locations" />
            <FilterSelect label="Property type" value={search.type} options={PROPERTY_TYPES} onChange={(v) => update("type", v)} allLabel="Residential & Commercial" />
            <FilterSelect label="Configuration" value={search.config} options={CONFIGURATIONS} onChange={(v) => update("config", v)} allLabel="Any configuration" />
          </FilterBar>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
          {results.length === 0 && <div className="mt-10"><EmptyResults /></div>}
        </div>
      </section>
    </>
  );
}
