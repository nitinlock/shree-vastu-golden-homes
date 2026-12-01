import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, Phone } from "lucide-react";

import logo from "@/assets/shree-vastu-logo.png.asset.json";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SITE } from "@/lib/site";

type NavTo =
  | "/"
  | "/projects"
  | "/resale"
  | "/rent"
  | "/land"
  | "/services"
  | "/about"
  | "/vastu-guide"
  | "/contact";

const PROPERTIES: { to: NavTo; label: string; hint: string }[] = [
  { to: "/projects", label: "New Projects", hint: "Running MahaRERA projects" },
  { to: "/resale", label: "Resale", hint: "Ready homes & offices" },
  { to: "/rent", label: "Rent", hint: "Flats, offices & shops" },
  { to: "/land", label: "Land & Plots", hint: "Clear-title parcels" },
];

const COMPANY: { to: NavTo; label: string; hint: string }[] = [
  { to: "/about", label: "About Us", hint: "Our story & mission" },
  { to: "/services", label: "Services", hint: "End-to-end support" },
  { to: "/vastu-guide", label: "Vastu & Legal Guide", hint: "How we verify" },
  { to: "/contact", label: "Contact", hint: "Visit our office" },
];

const linkCls =
  "rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground data-[status=active]:text-gold-deep";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="container-site flex h-18 items-center justify-between gap-4 py-2">
        <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="Shree Vastu Realty home">
          <img src={logo.url} alt="Shree Vastu Realty logo" width={72} height={57} className="h-12 w-auto" />
          <span className="hidden leading-tight sm:block">
            <span className="block font-serif text-lg font-semibold text-primary">Shree Vastu Realty</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-deep">Pvt Ltd · Navi Mumbai</span>
          </span>
        </Link>

        <nav className="hidden items-center lg:flex" aria-label="Main">
          <Link to="/" className={linkCls} activeOptions={{ exact: true }}>Home</Link>
          <NavDropdown label="Properties" items={PROPERTIES} />
          <Link to="/services" className={linkCls}>Services</Link>
          <NavDropdown label="Company" items={COMPANY} />
          <Link to="/contact" className={linkCls}>Contact</Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="gold" className="hidden sm:inline-flex">
            <a href={SITE.phoneHref}><Phone /> Call {SITE.phoneShort}</a>
          </Button>
          <Button asChild variant="gold" size="icon" className="sm:hidden" aria-label={`Call ${SITE.phoneShort}`}>
            <a href={SITE.phoneHref}><Phone /></a>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 overflow-y-auto bg-background">
              <SheetHeader>
                <SheetTitle className="font-serif text-xl">Menu</SheetTitle>
              </SheetHeader>
              <nav className="grid gap-6 px-4 pb-8" aria-label="Mobile">
                <Link to="/" onClick={() => setOpen(false)} className="font-serif text-lg">Home</Link>
                <MobileGroup title="Properties" items={PROPERTIES} onNavigate={() => setOpen(false)} />
                <MobileGroup title="Company" items={COMPANY} onNavigate={() => setOpen(false)} />
                <Button asChild variant="gold" size="xl">
                  <a href={SITE.phoneHref}><Phone /> Call {SITE.phoneShort}</a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function NavDropdown({ label, items }: { label: string; items: { to: NavTo; label: string; hint: string }[] }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className={`${linkCls} inline-flex items-center gap-1 outline-hidden`}>
        {label} <ChevronDown className="size-3.5 opacity-60" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64 p-2">
        {items.map((item) => (
          <DropdownMenuItem key={item.to} asChild className="cursor-pointer rounded-md p-3">
            <Link to={item.to} className="flex flex-col items-start gap-0.5">
              <span className="font-medium text-foreground">{item.label}</span>
              <span className="text-xs text-muted-foreground">{item.hint}</span>
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MobileGroup({ title, items, onNavigate }: { title: string; items: { to: NavTo; label: string }[]; onNavigate: () => void }) {
  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">{title}</p>
      <div className="grid gap-1">
        {items.map((item) => (
          <Link key={item.to} to={item.to} onClick={onNavigate} className="rounded-md py-2 text-base text-foreground/90 hover:text-foreground">
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
