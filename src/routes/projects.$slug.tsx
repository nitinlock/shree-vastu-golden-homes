import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, BadgeCheck, CalendarCheck, Check, FileDown, MapPin, Phone, TrainFront } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EnquiryDialog } from "@/components/site/EnquiryDialog";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Eyebrow } from "@/components/site/Section";
import { ProjectCard } from "@/components/site/ProjectCard";
import { getProject, PROJECTS } from "@/data/projects";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { slug: project.slug };
  },
  head: ({ loaderData, params }) => {
    const project = loaderData ? getProject(loaderData.slug) : undefined;
    if (!project) {
      return { meta: [{ title: "Project not found | Shree Vastu Realty" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${project.name}, ${project.location} | Shree Vastu Realty`;
    return {
      meta: [
        { title },
        { name: "description", content: project.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: project.summary },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/projects/${params.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/projects/${params.slug}` }],
    };
  },
  component: ProjectDetail,
  notFoundComponent: ProjectNotFound,
  errorComponent: ProjectError,
});

function ProjectNotFound() {
  return (
    <div className="container-site py-28 text-center">
      <h1 className="text-4xl font-semibold text-primary">Project not found</h1>
      <p className="mt-3 text-muted-foreground">This project may have sold out or moved.</p>
      <Button asChild className="mt-8"><Link to="/projects">See all projects</Link></Button>
    </div>
  );
}

function ProjectError() {
  return (
    <div className="container-site py-28 text-center">
      <h1 className="text-3xl font-semibold text-primary">This project didn't load</h1>
      <Button asChild className="mt-8"><Link to="/projects">Back to projects</Link></Button>
    </div>
  );
}

function ProjectDetail() {
  const { slug } = Route.useLoaderData();
  const project = getProject(slug);
  if (!project) return <ProjectNotFound />;
  const others = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);
  const region = project.location === "Dombivli East" ? "MMR" : "Navi Mumbai";

  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <img src={project.image} alt="" fetchPriority="high" width={1200} height={900} className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-hero-overlay" aria-hidden="true" />
        <div className="container-site py-16 sm:py-24">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground"><ArrowLeft className="size-4" /> All projects</Link>
          <div className="mt-8 max-w-3xl animate-fade-up">
            <Eyebrow light>{project.developer ? `by ${project.developer}` : `${project.location}, ${region}`}</Eyebrow>
            <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-6xl">{project.name}</h1>
            {(project.codename ?? project.tagline) && <p className="mt-3 font-serif text-xl italic text-gold">{project.codename ?? project.tagline}</p>}
            <p className="mt-5 flex items-start gap-2 text-primary-foreground/80"><MapPin className="mt-1 size-4 shrink-0 text-gold" /> {project.address}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.rera && <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-gradient px-3 py-1.5 text-xs font-bold text-accent-foreground"><BadgeCheck className="size-4" /> MahaRERA {project.rera}</span>}
              {project.configurations.map((c) => <span key={c} className="rounded-full border border-primary-foreground/30 px-3 py-1.5 text-xs font-medium">{c}</span>)}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <EnquiryDialog project={project.name}><Button variant="gold" size="xl"><CalendarCheck /> Schedule a Site Visit</Button></EnquiryDialog>
              <EnquiryDialog project={project.name} title="Request Brochure" purpose="receive the brochure and price sheet"><Button variant="outlineLight" size="xl"><FileDown /> Request Brochure</Button></EnquiryDialog>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card">
        <dl className="container-site grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
          {project.facts.map((f) => (
            <div key={f.label}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{f.label}</dt>
              <dd className="mt-1 font-serif text-lg font-semibold text-primary">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="grid gap-14">
            <div>
              <Eyebrow>Overview</Eyebrow>
              <div className="mt-5 grid gap-4 text-lg leading-relaxed text-foreground/80">
                {project.overview.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
              </div>
            </div>

            {project.units && (
              <div>
                <Eyebrow>Configurations & sizes</Eyebrow>
                <div className="mt-5 overflow-x-auto rounded-xl border border-border">
                  <table className="w-full min-w-[520px] text-left text-sm">
                    <thead className="bg-secondary text-xs uppercase tracking-wider text-muted-foreground">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Type</th>
                        <th className="px-4 py-3 font-semibold">Carpet area</th>
                        {project.units.some((u) => u.saleable) && <th className="px-4 py-3 font-semibold">Saleable / Sale area</th>}
                        {project.units.some((u) => u.price) && <th className="px-4 py-3 font-semibold">Agreement value</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-card">
                      {project.units.map((u) => (
                        <tr key={`${u.type}-${u.carpet}`}>
                          <td className="px-4 py-3 font-medium text-primary">{u.type}</td>
                          <td className="px-4 py-3">{u.carpet}</td>
                          {project.units?.some((x) => x.saleable) && <td className="px-4 py-3">{u.saleable ?? "—"}</td>}
                          {project.units?.some((x) => x.price) && <td className="px-4 py-3 font-semibold text-primary">{u.price ?? "—"}</td>}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {project.unitsNote && <p className="mt-3 text-xs text-muted-foreground">{project.unitsNote}</p>}
              </div>
            )}

            <div>
              <Eyebrow>{project.amenitiesTitle ?? "Amenities"}</Eyebrow>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.amenities.map((a) => (
                  <li key={a} className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm">
                    <Check className="size-4 shrink-0 text-gold-deep" /> {a}
                  </li>
                ))}
              </ul>
            </div>

            {project.specifications && (
              <div>
                <Eyebrow>Specifications</Eyebrow>
                <ul className="mt-5 grid gap-2 text-foreground/80">
                  {project.specifications.map((s) => <li key={s} className="flex gap-3"><span className="mt-2.5 h-px w-4 shrink-0 bg-gold" />{s}</li>)}
                </ul>
              </div>
            )}

            {project.connectivity.length > 0 && (
              <div>
                <Eyebrow>Connectivity</Eyebrow>
                <ul className="mt-5 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
                  {project.connectivity.map((c) => (
                    <li key={c.place} className="flex items-center justify-between gap-4 bg-card px-4 py-3 text-sm">
                      <span className="flex min-w-0 items-center gap-2"><TrainFront className="size-4 shrink-0 text-gold-deep" /> {c.place}</span>
                      <span className="shrink-0 font-semibold text-primary">{c.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.extras && (
              <div className="grid gap-4 sm:grid-cols-3">
                {project.extras.map((x) => (
                  <div key={x.title} className="rounded-xl bg-secondary p-5">
                    <p className="font-serif text-lg font-semibold text-primary">{x.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{x.body}</p>
                  </div>
                ))}
              </div>
            )}

            <p className="text-xs leading-relaxed text-muted-foreground">
              Floor plans, carpet areas and pricing are indicative, based on developer material, and subject to the developer's agreement and MahaRERA registration. Please verify at the time of booking.
            </p>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <p className="font-serif text-2xl font-semibold text-primary">Schedule a site visit</p>
              <p className="mt-1 text-sm text-muted-foreground">Get the brochure, latest price sheet and a guided visit.</p>
              <EnquiryForm project={project.name} className="mt-5 sm:grid-cols-1" />
              <Button asChild variant="outline" className="mt-3 w-full"><a href={SITE.phoneHref}><Phone /> Call {SITE.phoneShort}</a></Button>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-secondary/60 py-16 sm:py-20">
        <div className="container-site">
          <h2 className="text-3xl font-semibold text-primary">Other running projects</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}
