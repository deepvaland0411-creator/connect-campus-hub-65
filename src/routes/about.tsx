import { createFileRoute, Link } from "@tanstack/react-router";
import { Target, Users, Landmark, ShieldCheck } from "lucide-react";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About AlumniConnect — Sunrise Institute Alumni Office" },
      {
        name: "description",
        content:
          "AlumniConnect is the official engagement platform of Sunrise Institute of Technology, linking 5,000+ graduates with students, faculty and the campus.",
      },
      { property: "og:title", content: "About AlumniConnect" },
      {
        property: "og:description",
        content: "The official alumni engagement platform of Sunrise Institute of Technology.",
      },
    ],
  }),
  component: AboutPage,
});

const pillars = [
  {
    icon: Target,
    title: "Our mission",
    text: "Keep every graduate meaningfully connected to the campus — through mentorship, hiring, knowledge sharing and philanthropy.",
  },
  {
    icon: Users,
    title: "Who it serves",
    text: "Students seeking guidance, alumni seeking talent and community, and the alumni office running it all from one console.",
  },
  {
    icon: Landmark,
    title: "The institute",
    text: "Sunrise Institute of Technology, founded in 1976, has graduated over 5,000 engineers and managers across six departments.",
  },
  {
    icon: ShieldCheck,
    title: "Demo notice",
    text: "This is a frontend-only prototype. All alumni, jobs, events and donation data on this site is realistic mock data.",
  },
];

const milestones = [
  { year: "1976", text: "Institute founded with two departments and 90 students." },
  { year: "2001", text: "First formal alumni association chapter established in Mumbai." },
  { year: "2015", text: "Mentorship programme launched, pairing 120 students in year one." },
  { year: "2026", text: "AlumniConnect goes live as the single digital home of the network." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="About"
        title="The alumni network, finally in one place"
        description="AlumniConnect replaces scattered spreadsheets, WhatsApp groups and mailing lists with a single engagement platform."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2">
          {pillars.map((p) => (
            <div key={p.title} className="card-surface p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/8 text-primary">
                <p.icon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-lg font-semibold">{p.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>

        <section className="card-surface mt-12 p-6 sm:p-8">
          <h2 className="text-2xl font-bold">Milestones</h2>
          <ol className="mt-6 space-y-6 border-l border-border pl-6">
            {milestones.map((m) => (
              <li key={m.year} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-gold ring-4 ring-card" />
                <p className="font-display text-sm font-bold text-primary">{m.year}</p>
                <p className="mt-1 text-sm text-muted-foreground">{m.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12 overflow-hidden rounded-3xl bg-hero-gradient px-6 py-12 text-center text-primary-foreground sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">Explore the platform</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-primary-foreground/80">
            Jump into any of the three role-based dashboards to see how students, alumni and the
            alumni office use AlumniConnect.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild variant="gold">
              <Link to="/dashboard/student">Student Dashboard</Link>
            </Button>
            <Button asChild variant="onDark">
              <Link to="/dashboard/alumni">Alumni Dashboard</Link>
            </Button>
            <Button asChild variant="onDark">
              <Link to="/admin">Admin Console</Link>
            </Button>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
