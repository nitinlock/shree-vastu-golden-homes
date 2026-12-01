import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, Search, ShieldCheck } from "lucide-react";

import heroImg from "@/assets/img/hero.jpg";
import interiorImg from "@/assets/img/interior.jpg";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Eyebrow, SectionHeading } from "@/components/site/Section";
import { ProjectCard } from "@/components/site/ProjectCard";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { PROJECTS } from "@/data/projects";
import { SERVICES } from "@/data/services";
import {
  CATEGORIES,
  CATEGORY_PATH,
  HEADLINE,
  LOCATIONS,
  PROPERTY_TYPES,
  PUNCH_LINES,
  SITE,
  type Category,
} from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shree Vastu Realty — Right Property. Right Advice. Right for Life." },
      {
        name: "description",
        content:
          "Vastu-compliant, legally verified new projects, resale homes, rentals and land across Navi Mumbai & Mumbai. 10+ years, 300+ happy families.",
      },
      { property: "og:title", content: "Shree Vastu Realty — Right Property. Right Advice. Right for Life." },
      { property: "og:description", content: "Vastu-compliant, legally verified properties across Navi Mumbai & Mumbai." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const METRICS = [
  { value: "10+", label: "Years Industry Experience" },
  { value: "300+", label: "Happy Families & Businesses" },
  { value: "100%", label: "Vastu-Compliant & Legally Verified" },
  { value: "10,000", label: "Dreams — Our Mission" },
];

function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <FeaturedProjects />
      <WhyUs />
      <NoShortcuts />
      <Callback />
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
      <img src={heroImg} alt="" fetchPriority="high" width={1792} height={1008} className="absolute inset-0 -z-20 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-hero-overlay" aria-hidden="true" />
      <div className="container-site pb-40 pt-20 sm:pt-28 lg:pb-48">
        <div className="max-w-3xl animate-fade-up">
          <Eyebrow light>Vastu-focused real estate advisory · Navi Mumbai</Eyebrow>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-[4rem]">{HEADLINE}</h1>
          <p className="mt-6 font-serif text-xl italic text-gold sm:text-2xl">{PUNCH_LINES.primary}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="xl">
              <a href="#callback"><CalendarCheck /> Book a Site Visit</a>
            </Button>
            <Button asChild variant="outlineLight" size="xl">
              <a href={whatsappUrl("Hello Shree Vastu Realty, I'm looking for a property.")} target="_blank" rel="noreferrer">
                <WhatsAppIcon className="size-5" /> WhatsApp {SITE.phoneShort}
              </a>
            </Button>
          </div>
        </div>
      </div>
      <div className="container-site relative -mt-28 pb-10 lg:-mt-32">
        <QuickSearch />
      </div>
    </section>
  );
}

function QuickSearch() {
  const navigate = useNavigate();
  const [category, setCategory] = useState<Category>("New Project");
  const [type, setType] = useState("all");
  const [location, setLocation] = useState("all");

  function submit(e: FormEvent) {
    e.preventDefault();
    const search: Record<string, string> = {};
    if (type !== "all") search["type"] = type;
    if (location !== "all") search["location"] = location;
    void navigate({ to: CATEGORY_PATH[category], search });
  }

  const labelCls = "text-xs font-semibold uppercase tracking-wider text-muted-foreground";
  return (
    <form onSubmit={submit} aria-label="Quick property search" className="grid gap-4 rounded-2xl bg-card p-5 text-card-foreground shadow-card ring-1 ring-gold/30 sm:p-6 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end">
      <div className="grid gap-1.5">
        <Label htmlFor="qs-category" className={labelCls}>I'm looking for</Label>
        <Select value={category} onValueChange={(v) => setCategory(v as Category)}>
          <SelectTrigger id="qs-category" className="h-12"><SelectValue>{category}</SelectValue></SelectTrigger>
          <SelectContent>{CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="qs-type" className={labelCls}>Property type</Label>
        <Select value={type} onValueChange={setType}>
          <SelectTrigger id="qs-type" className="h-12"><SelectValue>{type === "all" ? "Residential & Commercial" : type}</SelectValue></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Residential & Commercial</SelectItem>
            {PROPERTY_TYPES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="qs-location" className={labelCls}>Location</Label>
        <Select value={location} onValueChange={setLocation}>
          <SelectTrigger id="qs-location" className="h-12"><SelectValue>{location === "all" ? "All locations" : location}</SelectValue></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All locations</SelectItem>
            {LOCATIONS.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <Button type="submit" size="xl" className="h-12"><Search /> Search</Button>
    </form>
  );
}

function TrustStrip() {
  return (
    <section className="border-b border-border bg-background">
      <div className="container-site grid grid-cols-2 gap-y-8 py-12 lg:grid-cols-4">
        {METRICS.map((m, i) => (
          <div key={m.label} className={`px-4 text-center ${i > 0 ? "lg:border-l lg:border-border" : ""}`}>
            <p className="font-serif text-4xl font-semibold text-gold-gradient sm:text-5xl">{m.value}</p>
            <p className="mt-2 text-sm font-medium text-muted-foreground">{m.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturedProjects() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Featured running projects" title="Handpicked, verified, ready for your visit." intro="Every project we recommend is MahaRERA-registered or clear-title, and checked for Vastu alignment." />
          <Button asChild variant="outline" size="lg" className="shrink-0">
            <Link to="/projects">All projects <ArrowRight /></Link>
          </Button>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="bg-primary py-20 text-primary-foreground sm:py-28">
      <div className="container-site">
        <SectionHeading light eyebrow="Why Shree Vastu Realty" title={<>Not Just Brokers. <span className="text-gold">Your Real Estate Partners.</span></>} intro="End-to-end support, from the first conversation to the day you get your keys." />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-primary-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <div key={s.slug} className="bg-primary p-8 transition-colors hover:bg-navy-soft">
              <div className="flex items-center justify-between">
                <s.icon className="size-8 text-gold" strokeWidth={1.5} />
                <span className="font-serif text-3xl text-primary-foreground/20">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">{s.short}</p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Button asChild variant="gold" size="lg"><Link to="/services">Explore our services <ArrowRight /></Link></Button>
        </div>
      </div>
    </section>
  );
}

function NoShortcuts() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <img src={interiorImg} alt="Sunlit, Vastu-aligned living room" loading="lazy" width={1200} height={900} className="aspect-[4/3] w-full rounded-2xl object-cover shadow-card" />
          <div className="absolute -bottom-6 -right-2 hidden max-w-xs rounded-xl bg-card p-5 shadow-card ring-1 ring-gold/30 sm:block">
            <p className="flex items-center gap-2 text-sm font-semibold text-primary"><ShieldCheck className="size-5 text-gold-deep" /> No shortcuts. No compromises.</p>
            <p className="mt-1 text-xs text-muted-foreground">Only Vastu-compliant & legally approved properties.</p>
          </div>
        </div>
        <div>
          <Eyebrow>Our promise</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold leading-tight text-primary sm:text-5xl">{PUNCH_LINES.money}</h2>
          <p className="mt-6 font-serif text-xl italic text-gold-deep">{PUNCH_LINES.find}</p>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            We would rather help you wait for the right property than push you into the wrong one. Because a property deal might last a few weeks, but the decision stays with you for years.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link to="/about">Our story</Link></Button>
            <Button asChild variant="outline" size="lg"><Link to="/vastu-guide">How we verify</Link></Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Callback() {
  return (
    <section id="callback" className="scroll-mt-20 bg-navy-deep py-20 text-primary-foreground sm:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeading light eyebrow="Book a site visit" title="Let's find your right address." intro="Tell us what you're looking for. Divesh and the team will call you back with options that genuinely fit." />
          <div className="mt-10 grid gap-4 text-sm">
            <a href={SITE.phoneHref} className="inline-flex items-center gap-3 font-serif text-2xl text-gold hover:underline">{SITE.phoneDisplay}</a>
            <p className="max-w-sm text-primary-foreground/70">{SITE.address}</p>
          </div>
        </div>
        <div className="rounded-2xl border border-primary-foreground/10 bg-primary p-6 sm:p-8">
          <EnquiryForm variant="dark" submitLabel="Request a callback on WhatsApp" />
        </div>
      </div>
    </section>
  );
}
