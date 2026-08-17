import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Bell,
  Briefcase,
  CalendarDays,
  HeartHandshake,
  Search,
  Users,
  Sparkles,
} from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/StatCard";
import { MentorCard } from "@/components/MentorCard";
import { AlumniCard } from "@/components/AlumniCard";
import { JobCard } from "@/components/JobCard";
import { alumni, events, jobs, notifications } from "@/data/mockData";

export const Route = createFileRoute("/dashboard/student")({
  head: () => ({
    meta: [
      { title: "Student Dashboard — AlumniConnect" },
      {
        name: "description",
        content:
          "Your student hub: recommended mentors and alumni, open internships, upcoming events and notifications.",
      },
      { property: "og:title", content: "Student Dashboard — AlumniConnect" },
      {
        property: "og:description",
        content: "Recommended mentors, internships and events for students.",
      },
    ],
  }),
  component: StudentDashboard,
});

const quickActions = [
  { label: "Find Mentor", icon: HeartHandshake, to: "/mentorship" as const },
  { label: "Find Internship", icon: Briefcase, to: "/jobs" as const },
  { label: "Explore Alumni", icon: Search, to: "/alumni" as const },
  { label: "Events", icon: CalendarDays, to: "/events" as const },
];

function StudentDashboard() {
  const mentors = alumni.filter((a) => a.mentor).slice(0, 3);
  const suggested = alumni.filter((a) => a.department === "Computer Science").slice(0, 3);
  const internships = jobs.filter((j) => j.type === "Internship").slice(0, 2);
  const upcoming = events.filter((e) => e.status === "upcoming").slice(0, 3);

  return (
    <SiteLayout>
      <section className="bg-hero-gradient text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold">
            Student dashboard
          </p>
          <h1 className="mt-3 text-3xl font-bold">Welcome back, Kabir 👋</h1>
          <p className="mt-2 text-sm text-primary-foreground/75">
            3rd Year · Computer Science · Roll No. CS23A104
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {quickActions.map((a) => (
              <Button key={a.label} asChild variant="onDark">
                <Link to={a.to}>
                  <a.icon /> {a.label}
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={HeartHandshake}
            label="Active mentorships"
            value="2"
            hint="1 pending request"
          />
          <StatCard icon={Briefcase} label="Applications" value="5" hint="2 in review" />
          <StatCard icon={CalendarDays} label="Events registered" value="3" hint="Next: 28 Aug" />
          <StatCard icon={Users} label="Alumni connections" value="18" hint="+4 this month" />
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-12">
            <section>
              <div className="flex items-center justify-between gap-4">
                <h2 className="flex items-center gap-2 text-xl font-bold">
                  <Sparkles className="h-5 w-5 text-gold" /> Recommended mentors
                </h2>
                <Button asChild variant="ghost" size="sm">
                  <Link to="/mentorship">View all</Link>
                </Button>
              </div>
              <div className="mt-5 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {mentors.map((m) => (
                  <MentorCard key={m.id} mentor={m} />
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-bold">Alumni from your department</h2>
                <Button asChild variant="ghost" size="sm">
                  <Link to="/alumni">View directory</Link>
                </Button>
              </div>
              <div className="mt-5 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {suggested.map((a) => (
                  <AlumniCard key={a.id} person={a} />
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-bold">Available internships</h2>
                <Button asChild variant="ghost" size="sm">
                  <Link to="/jobs">All openings</Link>
                </Button>
              </div>
              <div className="mt-5 grid gap-6">
                {internships.map((j) => (
                  <JobCard key={j.id} job={j} />
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <section className="card-surface p-6">
              <h2 className="flex items-center gap-2 text-base font-semibold">
                <CalendarDays className="h-4 w-4 text-primary" /> Upcoming events
              </h2>
              <ul className="mt-4 space-y-4">
                {upcoming.map((e) => (
                  <li key={e.id} className="flex gap-3">
                    <span className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-primary/8 text-primary">
                      <span className="font-display text-sm font-bold leading-none">
                        {e.displayDate.split(" ")[0]}
                      </span>
                      <span className="text-[10px] uppercase">{e.displayDate.split(" ")[1]}</span>
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{e.name}</p>
                      <p className="text-xs text-muted-foreground">{e.location}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline" className="mt-5 w-full">
                <Link to="/events">See all events</Link>
              </Button>
            </section>

            <section className="card-surface p-6">
              <h2 className="flex items-center gap-2 text-base font-semibold">
                <Bell className="h-4 w-4 text-primary" /> Recent notifications
              </h2>
              <ul className="mt-4 divide-y divide-border">
                {notifications.map((n) => (
                  <li key={n.id} className="py-3">
                    <p className="text-sm">{n.text}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{n.when}</p>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </SiteLayout>
  );
}
