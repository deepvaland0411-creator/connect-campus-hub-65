import { Link } from "@tanstack/react-router";
import { Building2, CheckCircle2, Clock } from "lucide-react";
import { useState } from "react";
import type { Alumni } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { ActionModal } from "./ActionModal";

export function MentorCard({ mentor }: { mentor: Alumni }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="card-surface hover-lift flex flex-col p-5">
      <div className="flex items-center gap-4">
        <img
          src={mentor.photo}
          alt={mentor.name}
          loading="lazy"
          width={64}
          height={64}
          className="h-16 w-16 rounded-2xl object-cover ring-2 ring-border"
        />
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold">{mentor.name}</h3>
          <p className="text-sm text-muted-foreground">{mentor.role}</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Building2 className="h-3.5 w-3.5" /> {mentor.company}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {mentor.expertise.map((e) => (
          <span
            key={e}
            className="rounded-md bg-primary/8 px-2 py-1 text-xs font-medium text-primary"
          >
            {e}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Clock className="h-4 w-4" /> {mentor.experience} experience
        </span>
        <span className="flex items-center gap-1.5 text-teal">
          <CheckCircle2 className="h-4 w-4" /> Available
        </span>
      </div>

      <div className="mt-5 flex gap-2">
        <Button size="sm" variant="gold" className="flex-1" onClick={() => setOpen(true)}>
          Request Mentorship
        </Button>
        <Button asChild size="sm" variant="outline">
          <Link to="/alumni/$alumniId" params={{ alumniId: mentor.id }}>
            Profile
          </Link>
        </Button>
      </div>

      <ActionModal
        open={open}
        onOpenChange={setOpen}
        title={`Request mentorship from ${mentor.name}`}
        description={`${mentor.role} at ${mentor.company} · ${mentor.expertise.join(", ")}`}
        fields={["name", "email", "message"]}
        confirmLabel="Send Request"
        successMessage={`Mentorship request sent to ${mentor.name}`}
      />
    </article>
  );
}
