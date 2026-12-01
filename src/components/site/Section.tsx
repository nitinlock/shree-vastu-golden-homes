import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={cn("flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em]", light ? "text-gold" : "text-gold-deep")}>
      <span className="gold-rule" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  light,
  center,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center [&>p:first-child]:justify-center")}>
      <Eyebrow light={!!light}>{eyebrow}</Eyebrow>
      <h2 className={cn("mt-4 text-3xl font-semibold leading-tight sm:text-4xl md:text-[2.75rem]", light ? "text-primary-foreground" : "text-primary")}>
        {title}
      </h2>
      {intro && <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", light ? "text-primary-foreground/75" : "text-muted-foreground")}>{intro}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: ReactNode; intro?: ReactNode; image?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
      {image && (
        <img src={image} alt="" fetchPriority="high" width={1792} height={1008} className="absolute inset-0 -z-20 size-full object-cover" />
      )}
      <div className="absolute inset-0 -z-10 bg-hero-overlay" aria-hidden="true" />
      <div className="container-site py-20 sm:py-28">
        <div className="max-w-3xl animate-fade-up">
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.1] sm:text-5xl md:text-6xl">{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">{intro}</p>}
        </div>
      </div>
    </section>
  );
}
