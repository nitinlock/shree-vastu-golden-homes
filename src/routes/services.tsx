import { createFileRoute } from "@tanstack/react-router";
import { Check, MessageCircle } from "lucide-react";

import interiorImg from "@/assets/img/interior.jpg";
import { Button } from "@/components/ui/button";
import { EnquiryDialog } from "@/components/site/EnquiryDialog";
import { PageHero, SectionHeading } from "@/components/site/Section";
import { SERVICES } from "@/data/services";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "End-to-End Real Estate Services | Shree Vastu Realty" },
      { name: "description", content: "Requirement mapping, property selection, Vastu consultation, home loan assistance, legal verification and possession support across Navi Mumbai & Mumbai." },
      { property: "og:title", content: "Our Services | Shree Vastu Realty" },
      { property: "og:description", content: "Not just brokers — your real estate partners from search to possession." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero image={interiorImg} eyebrow="End-to-end services" title="Not Just Brokers. Your Real Estate Partners." intro="Six steps, one team — so you never have to figure out property, Vastu, loans or legal work alone." />
      <section className="py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading eyebrow="How we work with you" title="From first conversation to the keys in your hand." />
          <ol className="mt-14 grid gap-6">
            {SERVICES.map((s, i) => (
              <li key={s.slug} className="grid gap-6 rounded-2xl border border-border bg-card p-7 shadow-card md:grid-cols-[auto_1fr_1.2fr] md:items-start md:gap-10 md:p-10">
                <div className="flex items-center gap-4 md:flex-col md:items-start">
                  <span className="font-serif text-5xl font-semibold text-gold-gradient">0{i + 1}</span>
                  <s.icon className="size-8 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-primary">{s.title}</h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{s.short}</p>
                </div>
                <ul className="grid gap-3">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm text-foreground/80">
                      <Check className="mt-0.5 size-4 shrink-0 text-gold-deep" /> {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary p-8 text-primary-foreground sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="font-serif text-2xl font-semibold">Not sure where to start?</p>
              <p className="mt-1 text-primary-foreground/75">Tell us your requirement — we'll take it from there.</p>
            </div>
            <EnquiryDialog title="Tell Us Your Requirement" purpose="discuss my property requirement">
              <Button variant="gold" size="xl"><MessageCircle /> Talk to an advisor</Button>
            </EnquiryDialog>
          </div>
        </div>
      </section>
    </>
  );
}
