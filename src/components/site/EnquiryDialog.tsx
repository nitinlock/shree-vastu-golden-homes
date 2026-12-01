import { useState, type ReactNode } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { EnquiryForm } from "./EnquiryForm";

type Props = {
  children: ReactNode;
  title?: string;
  project?: string;
  purpose?: string;
};

export function EnquiryDialog({
  children,
  title = "Schedule a Site Visit",
  project,
  purpose = "schedule a site visit",
}: Props) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">{title}</DialogTitle>
          <DialogDescription>
            {project ? `${project} — ` : ""}share a few details and we'll call you back within the day.
          </DialogDescription>
        </DialogHeader>
        <EnquiryForm
          {...(project ? { project } : {})}
          purpose={purpose}
          onSent={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
