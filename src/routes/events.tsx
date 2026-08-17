import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import { EventCard } from "@/components/EventCard";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { events } from "@/data/mockData";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Alumni Events & Reunions — AlumniConnect" },
      {
        name: "description",
        content:
          "Browse upcoming and past alumni events: homecoming, tech summits, career fairs and mentor mixers. Register in one click.",
      },
      { property: "og:title", content: "Alumni Events & Reunions — AlumniConnect" },
      {
        property: "og:description",
        content: "Homecoming, summits, career fairs and chapter meetups.",
      },
    ],
  }),
  component: EventsPage,
});

const categories = ["All", ...Array.from(new Set(events.map((e) => e.category)))];

function EventsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter(
      (e) =>
        (!q || `${e.name} ${e.location} ${e.description}`.toLowerCase().includes(q)) &&
        (category === "All" || e.category === category),
    );
  }, [query, category]);

  const upcoming = filtered.filter((e) => e.status === "upcoming");
  const past = filtered.filter((e) => e.status === "past");

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Events"
        title="Events & Reunions"
        description="From homecoming weekend to hiring lounges — everything happening across the alumni community."
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="card-surface flex flex-col gap-3 p-5 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events by name, venue or topic..."
              className="h-11 pl-9"
            />
          </div>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="h-11 sm:w-56">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>
                  {c === "All" ? "All Categories" : c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Tabs defaultValue="upcoming" className="mt-8">
          <TabsList>
            <TabsTrigger value="upcoming">Upcoming ({upcoming.length})</TabsTrigger>
            <TabsTrigger value="past">Past ({past.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="mt-6">
            {upcoming.length ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {upcoming.map((e) => (
                  <EventCard key={e.id} event={e} />
                ))}
              </div>
            ) : (
              <EmptyState label="No upcoming events match your search." />
            )}
          </TabsContent>

          <TabsContent value="past" className="mt-6">
            {past.length ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {past.map((e) => (
                  <EventCard key={e.id} event={e} />
                ))}
              </div>
            ) : (
              <EmptyState label="No past events match your search." />
            )}
          </TabsContent>
        </Tabs>
      </div>
    </SiteLayout>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="card-surface p-12 text-center">
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
