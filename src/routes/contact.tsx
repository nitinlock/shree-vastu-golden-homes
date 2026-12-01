import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin, Phone } from "lucide-react";

import heroImg from "@/assets/img/office.jpg";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/Section";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { SITE } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Book a Site Visit | Shree Vastu Realty, Kopar Khairane" },
      { name: "description", content: "Visit Shree Vastu Realty at Bhoomi Icon, Sector 9, Kopar Khairane, Navi Mumbai, or call +91 99872 91888 to book a site visit." },
      { property: "og:title", content: "Contact Shree Vastu Realty" },
      { property: "og:description", content: "Book a site visit or share your property requirement." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero image={heroImg} eyebrow="Contact & site visits" title="Let's talk about your right address." intro="Call, WhatsApp or drop by our Kopar Khairane office. Share your requirement below and we'll plan your site visit." />
      <section className="py-16 sm:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="grid content-start gap-6">
            <InfoCard icon={<MapPin />} title="Office">
              {SITE.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
              <a href={SITE.mapLink} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-semibold text-gold-deep hover:underline">Get directions →</a>
            </InfoCard>
            <InfoCard icon={<Phone />} title="Phone & WhatsApp">
              <a href={SITE.phoneHref} className="font-serif text-2xl font-semibold text-primary hover:underline">{SITE.phoneShort}</a>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild><a href={SITE.phoneHref}><Phone /> Call now</a></Button>
                <Button asChild variant="whatsapp"><a href={whatsappUrl("Hello Shree Vastu Realty, I'd like to book a site visit.")} target="_blank" rel="noreferrer"><WhatsAppIcon className="size-4" /> WhatsApp</a></Button>
              </div>
            </InfoCard>
            <InfoCard icon={<Clock />} title="Office hours">
              <span className="block">Monday – Sunday: 10:00 AM – 7:00 PM</span>
              <span className="block text-sm text-muted-foreground">Site visits by appointment, including weekends.</span>
            </InfoCard>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-10">
            <h2 className="text-3xl font-semibold text-primary">Site visit / property requirement</h2>
            <p className="mt-2 text-muted-foreground">Fill this in and WhatsApp opens with your details ready to send.</p>
            <EnquiryForm className="mt-8" purpose="book a site visit / share my property requirement" />
          </div>
        </div>
        <div className="container-site mt-12">
          <div className="overflow-hidden rounded-2xl border border-border shadow-card">
            <iframe title="Shree Vastu Realty office map — Kopar Khairane Sector 9" src={SITE.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-[420px] w-full border-0" />
          </div>
        </div>
      </section>
    </>
  );
}

function InfoCard({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-5 rounded-2xl border border-border bg-card p-6">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-gold-deep [&_svg]:size-5">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{title}</p>
        <div className="mt-2 leading-relaxed text-foreground/85">{children}</div>
      </div>
    </div>
  );
}
