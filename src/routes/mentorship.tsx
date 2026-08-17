import { createFileRoute } from "@tanstack/react-router";
import { Search, HeartHandshake, MessagesSquare, Target } from "lucide-react";
import { useMemo, useState } from "react";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import { MentorCard } from "@/components/MentorCard";
import { Input } from "@/components/ui/input";
import { alumni, expertiseAreas } from "@/data/mockData";

export const Route = createFileRoute("/mentorship")({
  head: () => ({
    meta: [
      { title: "Find an Alumni Mentor — AlumniConnect" },
      {
        name: "description",
        content:
          "Browse 500+ alumni mentors across software, data science, AI/ML, finance, marketing and entrepreneurship, and request 1:1 guidance.",
      },
      { property: "og:title", content: "Find an Alumni Mentor — AlumniConnect" },
      {
        property: "og:description",
        content: "Request 1:1 mentorship from alumni in your field.",
      },
    ],
  }),
  component: MentorshipPage,
});

const howItWorks = [
  {
    icon: Search,
    title: "Find a mentor",
    text: "Filter alumni by expertise, company and years of experience.",
  },
  {
    icon: MessagesSquare,
    title: "Send a request",
    text: "Share what you need help with — a portfolio review, interview prep or career advice.",
  },
  {
    icon: Target,
    title: "Meet & grow",
    text: "Agree on a cadence, track goals and keep the conversation going through the year.",
  },
];

function MentorshipPage() {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("All");

  const mentors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return alumni.filter(
      (a) =>
        a.mentor &&
        (area === "All" || a.expertise.includes(area)) &&
        (!q ||
          `${a.name} ${a.company} ${a.role} ${a.expertise.join(" ")}`.toLowerCase().includes(q)),
    );
  }, [query, area]);

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Mentorship"
        title="Learn from alumni who've done it"
        description="Students and recent graduates can request structured 1:1 mentorship from alumni volunteering their time."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {howItWorks.map((s, i) => (
            <div key={s.title} className="card-surface p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/8 text-primary">
                  <s.icon className="h-5 w-5" />
                </span>
                <span className="font-display text-sm font-semibold text-muted-foreground">
                  Step {i + 1}
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>

        <div className="card-surface mt-10 p-5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search mentors by name, company or expertise..."
              className="h-11 pl-9"
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {["All", ...expertiseAreas].map((a) => (
              <button
                key={a}
                onClick={() => setArea(a)}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  area === a
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:bg-accent"
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
          <HeartHandshake className="h-4 w-4" />
          <span className="font-semibold text-foreground">{mentors.length}</span> mentors available
          {area !== "All" && <span>in {area}</span>}
        </div>

        {mentors.length ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mentors.map((m) => (
              <MentorCard key={m.id} mentor={m} />
            ))}
          </div>
        ) : (
          <div className="card-surface mt-6 p-12 text-center">
            <p className="text-sm text-muted-foreground">
              No mentors match that filter yet — try another expertise area.
            </p>
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
