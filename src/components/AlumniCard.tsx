import { Link } from "@tanstack/react-router";
import { Briefcase, MapPin, GraduationCap, UserPlus } from "lucide-react";
import type { Alumni } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export function AlumniCard({ person }: { person: Alumni }) {
  return (
    <article className="card-surface hover-lift flex flex-col p-5">
      <div className="flex items-start gap-4">
        <img
          src={person.photo}
          alt={person.name}
          loading="lazy"
          width={64}
          height={64}
          className="h-16 w-16 rounded-2xl object-cover ring-2 ring-border"
        />
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold">{person.name}</h3>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <GraduationCap className="h-3.5 w-3.5" /> Class of {person.gradYear} ·{" "}
            {person.department}
          </p>
          {person.mentor && (
            <Badge className="mt-2 bg-teal/15 text-foreground hover:bg-teal/15">Mentor</Badge>
          )}
        </div>
      </div>

      <div className="mt-4 space-y-1.5 text-sm">
        <p className="flex items-center gap-2 font-medium">
          <Briefcase className="h-4 w-4 text-muted-foreground" /> {person.role}
        </p>
        <p className="pl-6 text-muted-foreground">{person.company}</p>
        <p className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="h-4 w-4" /> {person.location}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {person.skills.slice(0, 3).map((s) => (
          <span
            key={s}
            className="rounded-md bg-secondary px-2 py-1 text-xs text-secondary-foreground"
          >
            {s}
          </span>
        ))}
        {person.skills.length > 3 && (
          <span className="rounded-md bg-secondary px-2 py-1 text-xs text-muted-foreground">
            +{person.skills.length - 3}
          </span>
        )}
      </div>

      <div className="mt-5 flex gap-2">
        <Button asChild size="sm" className="flex-1">
          <Link to="/alumni/$alumniId" params={{ alumniId: person.id }}>
            View Profile
          </Link>
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="flex-1"
          onClick={() =>
            toast.success(`Connection request sent to ${person.name}`, {
              description: "They will be notified in the demo network.",
            })
          }
        >
          <UserPlus /> Connect
        </Button>
      </div>
    </article>
  );
}
