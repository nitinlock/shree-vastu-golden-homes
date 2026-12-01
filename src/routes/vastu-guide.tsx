import { useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Compass, FileCheck2 } from "lucide-react";

import heroImg from "@/assets/img/interior.jpg";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { EnquiryDialog } from "@/components/site/EnquiryDialog";
import { PageHero, SectionHeading } from "@/components/site/Section";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/vastu-guide")({
  head: () => ({
    meta: [
      { title: "Vastu & Legal Clarity Standards | Shree Vastu Realty" },
      { name: "description", content: "How Shree Vastu Realty verifies Vastu alignment and legal documents — entrance, kitchen, bedroom, light, MahaRERA, clear title, OC/CC and bank approvals." },
      { property: "og:title", content: "Vastu & Legal Checklist | Shree Vastu Realty" },
      { property: "og:description", content: "Our interactive checklist for a Vastu-aligned, legally clear property." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/vastu-guide" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/vastu-guide" }],
  }),
  component: VastuGuidePage,
});

type Item = { id: string; title: string; detail: string };

const VASTU: Item[] = [
  { id: "entrance", title: "Entrance direction", detail: "Main door ideally faces East, North or North-East to welcome light and positive energy." },
  { id: "kitchen", title: "Kitchen placement", detail: "Kitchen in the South-East (Agni) zone; the cook faces East while cooking." },
  { id: "master", title: "Master bedroom", detail: "Master bedroom in the South-West for stability; head towards South or East while sleeping." },
  { id: "light", title: "Natural light & ventilation", detail: "Large openings in the North and East; cross-ventilation in living areas and bedrooms." },
  { id: "toilets", title: "Toilets & bathrooms", detail: "Kept away from the North-East corner and not directly opposite the kitchen or pooja space." },
  { id: "shape", title: "Plot & flat shape", detail: "Square or rectangular layouts preferred; cuts in the North-East corner avoided." },
];

const LEGAL: Item[] = [
  { id: "rera", title: "MahaRERA registration", detail: "Project registration number verified on the MahaRERA portal, with plans and timelines matched." },
  { id: "title", title: "Clear title", detail: "Title search, 7/12 extract and ownership chain checked for encumbrances and disputes." },
  { id: "ccoc", title: "CC / OC", detail: "Commencement Certificate for under-construction projects; Occupancy Certificate for ready homes." },
  { id: "plans", title: "Approved plans", detail: "Building plan approvals from the planning authority (CIDCO / NMMC / KDMC) cross-checked." },
  { id: "bank", title: "Bank approvals", detail: "Project approved by leading banks for home loans — an extra layer of due diligence." },
  { id: "agreement", title: "Agreement review", detail: "Sale agreement, payment schedule, carpet area and possession clauses reviewed before you sign." },
];

function VastuGuidePage() {
  return (
    <>
      <PageHero image={heroImg} eyebrow="Vastu & legal clarity" title="Peace of mind is built into every property we show." intro="Use our checklist on any home you're considering — this is exactly how we verify each property before recommending it." />
      <section className="py-20 sm:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <Checklist icon={<Compass className="size-7" strokeWidth={1.5} />} eyebrow="Vastu alignment" title="Is the home Vastu-aligned?" items={VASTU} />
          <Checklist icon={<FileCheck2 className="size-7" strokeWidth={1.5} />} eyebrow="Legal documentation" title="Is the paperwork clear?" items={LEGAL} />
        </div>
        <div className="container-site mt-16">
          <div className="rounded-2xl bg-primary p-8 text-primary-foreground sm:p-12">
            <SectionHeading light eyebrow="Want us to check a property?" title="Send us the details — we'll verify it for you." intro="Vastu and legal checks are part of every property we help you buy." />
            <div className="mt-8">
              <EnquiryDialog title="Request a Vastu & Legal Check" purpose="get a property checked for Vastu and legal clarity">
                <Button variant="gold" size="xl">Request a check</Button>
              </EnquiryDialog>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Checklist({ icon, eyebrow, title, items }: { icon: ReactNode; eyebrow: string; title: string; items: Item[] }) {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const pct = Math.round((checked.size / items.length) * 100);

  function toggle(id: string, on: boolean) {
    setChecked((prev) => {
      const next = new Set(prev);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
      <div className="flex items-center gap-4">
        <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-gold-deep">{icon}</span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">{eyebrow}</p>
          <h2 className="text-2xl font-semibold text-primary">{title}</h2>
        </div>
      </div>
      <div className="mt-6">
        <div className="flex justify-between text-sm"><span className="text-muted-foreground">Checked</span><span className="font-semibold text-primary">{checked.size} / {items.length}</span></div>
        <Progress value={pct} className="mt-2 h-2" aria-label={`${eyebrow} progress`} />
      </div>
      <ul className="mt-6 grid gap-3">
        {items.map((item) => {
          const on = checked.has(item.id);
          return (
            <li key={item.id}>
              <label className={cn("flex cursor-pointer gap-4 rounded-xl border p-4 transition-colors", on ? "border-gold bg-secondary" : "border-border hover:border-gold/60")}>
                <Checkbox checked={on} onCheckedChange={(v) => toggle(item.id, v === true)} className="mt-1" aria-label={item.title} />
                <span>
                  <span className="block font-semibold text-primary">{item.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{item.detail}</span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      {checked.size === items.length && (
        <p className="mt-5 rounded-lg bg-gold-gradient px-4 py-3 text-sm font-semibold text-accent-foreground">All clear — this is the standard every Shree Vastu property meets.</p>
      )}
    </div>
  );
}
