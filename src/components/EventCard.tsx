import { CalendarDays, Clock, MapPin, Users } from "lucide-react";
import { useState } from "react";
import type { CollegeEvent } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { ActionModal } from "./ActionModal";

export function EventCard({ event }: { event: CollegeEvent }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="card-surface hover-lift flex flex-col overflow-hidden">
      <div
        className="relative flex h-40 items-end p-4"
        style={{ backgroundImage: event.gradient }}
      >
        <span className="absolute right-3 top-3 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
          {event.category}
        </span>
        <div className="rounded-xl bg-white/90 px-3 py-2 text-center">
          <p className="font-display text-xl font-bold leading-none text-primary">
            {event.displayDate.split(" ")[0]}
          </p>
          <p className="text-xs font-semibold uppercase text-primary/70">
            {event.displayDate.split(" ")[1]} {event.displayDate.split(" ")[2]}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-semibold">{event.name}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{event.description}</p>

        <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4" /> {event.displayDate}
          </li>
          <li className="flex items-center gap-2">
            <Clock className="h-4 w-4" /> {event.time}
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="h-4 w-4" /> {event.location}
          </li>
          <li className="flex items-center gap-2">
            <Users className="h-4 w-4" /> {event.attendees.toLocaleString("en-IN")} attending
          </li>
        </ul>

        <div className="mt-5 flex-1" />
        <Button
          variant={event.status === "upcoming" ? "gold" : "outline"}
          disabled={event.status === "past"}
          onClick={() => setOpen(true)}
        >
          {event.status === "upcoming" ? "Register" : "Event Completed"}
        </Button>
      </div>

      <ActionModal
        open={open}
        onOpenChange={setOpen}
        title={`Register for ${event.name}`}
        description={`${event.displayDate} · ${event.time} · ${event.location}`}
        fields={["name", "email", "message"]}
        confirmLabel="Confirm Registration"
        successMessage={`You're registered for ${event.name}`}
      />
    </article>
  );
}
