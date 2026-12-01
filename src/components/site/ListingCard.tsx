import type { ReactNode } from "react";
import { MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EnquiryDialog } from "./EnquiryDialog";

type Props = {
  image: string;
  title: string;
  location: string;
  tag: string;
  price: ReactNode;
  meta: { label: string; value: string }[];
  badges?: string[];
  cta: string;
  purpose: string;
};

export function ListingCard({ image, title, location, tag, price, meta, badges, cta, purpose }: Props) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={image} alt="" loading="lazy" width={1200} height={750} className="size-full object-cover" />
        <span className="absolute left-3 top-3 rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold text-primary-foreground">{tag}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-1.5 text-xs font-medium text-gold-deep"><MapPin className="size-3.5" /> {location}</p>
        <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-primary">{title}</h3>
        <div className="mt-3">{price}</div>
        <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-border py-3 text-xs">
          {meta.map((m) => (
            <div key={m.label} className="min-w-0">
              <dt className="text-muted-foreground">{m.label}</dt>
              <dd className="truncate font-semibold text-foreground">{m.value}</dd>
            </div>
          ))}
        </dl>
        {badges && badges.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {badges.map((b) => (
              <li key={b} className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground">✓ {b}</li>
            ))}
          </ul>
        )}
        <div className="mt-auto pt-5">
          <EnquiryDialog project={`${title} (${location})`} title={cta} purpose={purpose}>
            <Button className="w-full">{cta}</Button>
          </EnquiryDialog>
        </div>
      </div>
    </article>
  );
}
