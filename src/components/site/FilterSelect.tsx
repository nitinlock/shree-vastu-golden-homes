import type { ReactNode } from "react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Option = string | { value: string; label: string };

export function FilterSelect({
  label,
  value,
  options,
  onChange,
  allLabel = "All",
}: {
  label: string;
  value: string | undefined;
  options: readonly Option[];
  onChange: (value: string | undefined) => void;
  allLabel?: string;
}) {
  const id = `filter-${label.toLowerCase().replace(/\W+/g, "-")}`;
  const current = options.find((o) => (typeof o === "string" ? o : o.value) === value);
  const currentLabel = current === undefined ? allLabel : typeof current === "string" ? current : current.label;
  return (
    <div className="grid min-w-0 gap-1.5">
      <Label htmlFor={id} className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</Label>
      <Select value={value ?? "all"} onValueChange={(v) => onChange(v === "all" ? undefined : v)}>
        <SelectTrigger id={id} className="h-11 bg-card"><SelectValue>{currentLabel}</SelectValue></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{allLabel}</SelectItem>
          {options.map((o) => {
            const v = typeof o === "string" ? o : o.value;
            const l = typeof o === "string" ? o : o.label;
            return <SelectItem key={v} value={v}>{l}</SelectItem>;
          })}
        </SelectContent>
      </Select>
    </div>
  );
}

export function FilterBar({ children, count, onReset }: { children: ReactNode; count: number; onReset: () => void }) {
  return (
    <div className="rounded-xl border border-border bg-secondary/60 p-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]">{children}</div>
      <div className="mt-4 flex items-center justify-between text-sm">
        <p className="text-muted-foreground"><span className="font-semibold text-foreground">{count}</span> {count === 1 ? "property" : "properties"} found</p>
        <button type="button" onClick={onReset} className="font-medium text-gold-deep underline-offset-4 hover:underline">Clear filters</button>
      </div>
    </div>
  );
}

export function EmptyResults() {
  return (
    <div className="rounded-xl border border-dashed border-border p-12 text-center">
      <p className="font-serif text-xl text-primary">No matches right now</p>
      <p className="mt-2 text-sm text-muted-foreground">Try fewer filters — or tell us what you need and we'll find it for you.</p>
    </div>
  );
}
