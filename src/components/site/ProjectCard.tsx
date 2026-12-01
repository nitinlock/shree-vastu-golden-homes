import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, CalendarCheck, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Project } from "@/data/projects";
import { EnquiryDialog } from "./EnquiryDialog";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card transition-shadow hover:shadow-gold">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={project.image} alt={`${project.name} exterior`} loading="lazy" width={1200} height={900} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {project.rera && (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/90 px-2.5 py-1 text-[11px] font-semibold text-primary-foreground backdrop-blur">
              <BadgeCheck className="size-3.5 text-gold" /> MahaRERA {project.rera}
            </span>
          )}
        </div>
        <span className="absolute bottom-3 left-3 rounded-full bg-background/95 px-3 py-1 text-xs font-semibold text-primary">
          {project.configurations.join(" · ")}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-1.5 text-xs font-medium text-gold-deep">
          <MapPin className="size-3.5" /> {project.location}, {project.location === "Dombivli East" ? "MMR" : "Navi Mumbai"}
        </p>
        <h3 className="mt-2 text-2xl font-semibold text-primary">{project.name}</h3>
        {project.developer && <p className="text-sm text-muted-foreground">by {project.developer}</p>}
        <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/75">{project.summary}</p>
        {project.startingPrice && (
          <p className="mt-4 text-sm text-muted-foreground">
            Starting <span className="font-serif text-xl font-semibold text-primary">{project.startingPrice}</span>
          </p>
        )}
        <div className="mt-5 grid grid-cols-2 gap-2">
          <Button asChild variant="outline">
            <Link to="/projects/$slug" params={{ slug: project.slug }}>
              View Details <ArrowRight />
            </Link>
          </Button>
          <EnquiryDialog project={project.name}>
            <Button variant="default"><CalendarCheck /> Book Site Visit</Button>
          </EnquiryDialog>
        </div>
      </div>
    </article>
  );
}
