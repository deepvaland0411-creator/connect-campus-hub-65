import { Building2, MapPin, Clock, BriefcaseBusiness, Wallet } from "lucide-react";
import { useState } from "react";
import type { Job } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { ActionModal } from "./ActionModal";

export function JobCard({ job }: { job: Job }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="card-surface hover-lift p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold">{job.title}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Building2 className="h-4 w-4" /> {job.company}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            job.type === "Internship" ? "bg-teal/15 text-foreground" : "bg-primary/10 text-primary"
          }`}
        >
          {job.type}
        </span>
      </div>

      <div className="mt-4 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
        <p className="flex items-center gap-2">
          <MapPin className="h-4 w-4" /> {job.location}
        </p>
        <p className="flex items-center gap-2">
          <BriefcaseBusiness className="h-4 w-4" /> {job.experience}
        </p>
        <p className="flex items-center gap-2">
          <Wallet className="h-4 w-4" /> {job.salary}
        </p>
        <p className="flex items-center gap-2">
          <Clock className="h-4 w-4" /> Posted {job.posted}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {job.skills.map((s) => (
          <span
            key={s}
            className="rounded-md bg-secondary px-2 py-1 text-xs text-secondary-foreground"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Referred by {job.postedBy}</p>
        <Button size="sm" variant="gold" onClick={() => setOpen(true)}>
          Apply
        </Button>
      </div>

      <ActionModal
        open={open}
        onOpenChange={setOpen}
        title={`Apply · ${job.title}`}
        description={`${job.company} · ${job.location} · ${job.type}`}
        fields={["name", "email", "message"]}
        confirmLabel="Submit Application"
        successMessage={`Application sent to ${job.company}`}
      />
    </article>
  );
}
