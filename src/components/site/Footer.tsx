import { Link } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";

import logo from "@/assets/shree-vastu-logo.png.asset.json";
import { PUNCH_LINES, SITE } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

const COLS = [
  {
    title: "Properties",
    links: [
      { to: "/projects", label: "New & Running Projects" },
      { to: "/resale", label: "Resale Properties" },
      { to: "/rent", label: "Rental Properties" },
      { to: "/land", label: "Land & Plots" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/", label: "Home" },
      { to: "/about", label: "About Us" },
      { to: "/services", label: "Services" },
      { to: "/vastu-guide", label: "Vastu & Legal Guide" },
      { to: "/contact", label: "Contact & Site Visit" },
    ],
  },
  {
    title: "Legal",
    links: [
      { to: "/privacy-policy", label: "Privacy Policy" },
      { to: "/terms-and-conditions", label: "Terms & Conditions" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="inline-flex rounded-lg bg-primary-foreground p-3">
            <img src={logo.url} alt="Shree Vastu Realty logo" width={120} height={94} loading="lazy" className="h-20 w-auto" />
          </div>
          <p className="mt-6 font-serif text-2xl leading-snug text-gold">{PUNCH_LINES.trust}</p>
          <div className="mt-6 grid gap-3 text-sm text-primary-foreground/75">
            <a href={SITE.mapLink} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-primary-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>{SITE.address}</span>
            </a>
            <a href={SITE.phoneHref} className="flex items-center gap-3 hover:text-primary-foreground">
              <Phone className="size-4 shrink-0 text-gold" /> {SITE.phoneDisplay}
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-primary-foreground">
              <WhatsAppIcon className="size-4 shrink-0 text-gold" /> WhatsApp us
            </a>
          </div>
        </div>
        {COLS.map((col) => (
          <div key={col.title}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{col.title}</p>
            <ul className="mt-5 grid gap-3 text-sm">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-primary-foreground/75 transition-colors hover:text-primary-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Shree Vastu Realty Pvt Ltd. All Rights Reserved.</p>
          <p>Vastu-compliant & legally verified properties across Navi Mumbai & Mumbai.</p>
        </div>
      </div>
    </footer>
  );
}
