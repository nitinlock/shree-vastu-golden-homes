import { useId, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORIES, LOCATIONS, PROPERTY_TYPES } from "@/lib/site";
import { buildEnquiryMessage, isValidIndianPhone, whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type Props = {
  /** Property or project the enquiry is about; hides the category pickers. */
  project?: string;
  purpose?: string;
  defaultCategory?: string;
  defaultType?: string;
  showDate?: boolean;
  submitLabel?: string;
  variant?: "light" | "dark";
  onSent?: () => void;
  className?: string;
};

export function EnquiryForm({
  project,
  purpose = "schedule a site visit",
  defaultCategory = "",
  defaultType = "",
  showDate = true,
  submitLabel = "Send on WhatsApp",
  variant = "light",
  onSent,
  className,
}: Props) {
  const id = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState(defaultCategory);
  const [propertyType, setPropertyType] = useState(defaultType);
  const [location, setLocation] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const dark = variant === "dark";
  const labelCls = cn("text-xs font-semibold uppercase tracking-wider", dark ? "text-primary-foreground/80" : "text-muted-foreground");
  const fieldCls = cn("h-11", dark ? "border-primary-foreground/20 bg-primary-foreground/5 text-primary-foreground placeholder:text-primary-foreground/50" : "bg-card");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Please enter your name";
    if (!isValidIndianPhone(phone)) next.phone = "Enter a valid 10-digit mobile number";
    setErrors(next);
    if (next.name || next.phone) return;

    const text = buildEnquiryMessage({
      name,
      phone,
      purpose,
      ...(project ? { project } : {}),
      category,
      propertyType,
      location,
      visitDate,
      message,
    });
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp", {
      description: "Your details are ready — just tap Send and our team will call you back.",
    });
    setName("");
    setPhone("");
    setVisitDate("");
    setMessage("");
    onSent?.();
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={cn("grid gap-4 sm:grid-cols-2", className)}>
      <div className="grid gap-1.5">
        <Label htmlFor={`${id}-name`} className={labelCls}>Full name</Label>
        <Input id={`${id}-name`} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" className={fieldCls} aria-invalid={!!errors.name} />
        {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor={`${id}-phone`} className={labelCls}>Mobile number</Label>
        <Input id={`${id}-phone`} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="98XXXXXXXX" inputMode="tel" autoComplete="tel" className={fieldCls} aria-invalid={!!errors.phone} />
        {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
      </div>

      {!project && (
        <>
          <div className="grid gap-1.5">
            <Label htmlFor={`${id}-cat`} className={labelCls}>Looking for</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id={`${id}-cat`} className={fieldCls}><SelectValue placeholder="Choose category" /></SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor={`${id}-type`} className={labelCls}>Property type</Label>
            <Select value={propertyType} onValueChange={setPropertyType}>
              <SelectTrigger id={`${id}-type`} className={fieldCls}><SelectValue placeholder="Residential or Commercial" /></SelectTrigger>
              <SelectContent>
                {PROPERTY_TYPES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor={`${id}-loc`} className={labelCls}>Preferred location</Label>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger id={`${id}-loc`} className={fieldCls}><SelectValue placeholder="Any location" /></SelectTrigger>
              <SelectContent>
                {LOCATIONS.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </>
      )}

      {showDate && (
        <div className="grid gap-1.5">
          <Label htmlFor={`${id}-date`} className={labelCls}>Preferred visit date</Label>
          <Input id={`${id}-date`} type="date" value={visitDate} onChange={(e) => setVisitDate(e.target.value)} className={fieldCls} />
        </div>
      )}

      <div className="grid gap-1.5 sm:col-span-2">
        <Label htmlFor={`${id}-msg`} className={labelCls}>Your requirement (optional)</Label>
        <Textarea id={`${id}-msg`} value={message} onChange={(e) => setMessage(e.target.value)} rows={3} placeholder="Budget, BHK, possession timeline…" className={cn(fieldCls, "h-auto")} />
      </div>

      <div className="sm:col-span-2">
        <Button type="submit" variant="whatsapp" size="xl" className="w-full">
          <Send /> {submitLabel}
        </Button>
        <p className={cn("mt-2 text-center text-xs", dark ? "text-primary-foreground/60" : "text-muted-foreground")}>
          Opens WhatsApp with your details filled in for +91 99872 91888.
        </p>
      </div>
    </form>
  );
}
