import { Phone } from "lucide-react";

import { SITE } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href={SITE.phoneHref}
        aria-label={`Call ${SITE.phoneShort}`}
        className="flex size-13 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-card ring-2 ring-gold transition-transform hover:scale-105"
      >
        <Phone className="size-5" />
      </a>
      <a
        href={whatsappUrl("Hello Shree Vastu Realty, I'd like to know more about your properties.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex size-13 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-card transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="size-6" />
      </a>
    </div>
  );
}
