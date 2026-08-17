import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Users,
  HeartHandshake,
  Building2,
  CalendarDays,
  Search,
  Briefcase,
  HandCoins,
  Network,
  ArrowRight,
  Quote,
} from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { EventCard } from "@/components/EventCard";
import { alumni, events, successStories } from "@/data/mockData";
import heroImage from "@/assets/hero-alumni.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AlumniConnect — Alumni Network of Sunrise Institute" },
      {
        name: "description",
        content:
          "Connect. Grow. Give Back. Explore 5,000+ alumni, find mentors, discover jobs and events on the AlumniConnect platform.",
      },
      { property: "og:title", content: "AlumniConnect — Connect. Grow. Give Back." },
      {
        property: "og:description",
        content: "The digital alumni network for students, mentors and graduates.",
      },
    ],
  }),
  component: Home,
});

const stats = [
  { icon: Users, value: "5,000+", label: "Alumni Worldwide" },
  { icon: HeartHandshake, value: "500+", label: "Active Mentors" },
  { icon: Building2, value: "250+", label: "Companies" },
  { icon: CalendarDays, value: "100+", label: "Events Hosted" },
];

const benefits = [
  {
    icon: Search,
    title: "Searchable Alumni Directory",
    text: "Find graduates by batch, department, city, company or industry in seconds.",
  },
  {
    icon: HeartHandshake,
    title: "1:1 Mentorship",
    text: "Students request guidance from alumni across engineering, finance and product.",
  },
  {
    icon: Briefcase,
    title: "Referral-first Job Board",
    text: "Roles and internships posted directly by alumni hiring from campus.",
  },
  {
    icon: CalendarDays,
    title: "Reunions & Meetups",
    text: "Register for homecoming, summits, career fairs and chapter meetups.",
  },
  {
    icon: HandCoins,
    title: "Give Back",
    text: "Fund scholarships, labs and campus infrastructure through transparent campaigns.",
  },
  {
    icon: Network,
    title: "Chapters & Community",
    text: "City and industry chapters keep the network active all year round.",
  },
];

function Home() {
  const upcoming = events.filter((e) => e.status === "upcoming").slice(0, 3);
  const featured = alumni.slice(0, 4);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-gradient text-primary-foreground">
        <img
          src={heroImage}
          alt="Alumni networking at the campus atrium"
          width={1600}
          height={1008}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
              Sunrise Institute of Technology
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Connect. Grow. <span className="text-gold">Give Back.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base text-primary-foreground/80 sm:text-lg">
              AlumniConnect is the official digital home of our alumni community — one place to
              discover graduates, mentor students, share opportunities and support the campus that
              shaped you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="gold">
                <Link to="/alumni">
                  Explore Alumni <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="onDark">
                <Link to="/login">Join Network</Link>
              </Button>
            </div>

            <dl className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <s.icon className="h-5 w-5 text-gold" />
                  <dt className="mt-3 font-display text-2xl font-bold sm:text-3xl">{s.value}</dt>
                  <dd className="mt-1 text-xs text-primary-foreground/70">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hidden lg:block">
            <div className="rounded-3xl border border-primary-foreground/15 bg-primary-foreground/8 p-6 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                Featured alumni
              </p>
              <ul className="mt-4 space-y-3">
                {featured.map((a) => (
                  <li key={a.id}>
                    <Link
                      to="/alumni/$alumniId"
                      params={{ alumniId: a.id }}
                      className="flex items-center gap-3 rounded-2xl bg-primary-foreground/8 p-3 transition-colors hover:bg-primary-foreground/15"
                    >
                      <img
                        src={a.photo}
                        alt={a.name}
                        loading="lazy"
                        width={44}
                        height={44}
                        className="h-11 w-11 rounded-xl object-cover"
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold">{a.name}</span>
                        <span className="block truncate text-xs text-primary-foreground/70">
                          {a.role} · {a.company}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Button asChild variant="onDark" className="mt-4 w-full">
                <Link to="/alumni">View full directory</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Why AlumniConnect
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            One platform for alumni, students and the institute
          </h2>
          <p className="mt-4 text-muted-foreground">
            Everything the alumni office manually tracked across spreadsheets now lives in a single
            engagement hub.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title} className="card-surface hover-lift p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/8 text-primary">
                <b.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold">{b.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming events */}
      <section className="bg-secondary/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                What's next
              </p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Upcoming events</h2>
            </div>
            <Button asChild variant="outline">
              <Link to="/events">
                All events <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </div>
      </section>

      {/* Success stories */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Alumni stories
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Where the network took them</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {successStories.map((s) => (
            <figure key={s.name} className="card-surface flex flex-col p-6">
              <Quote className="h-6 w-6 text-gold" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                {s.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <img
                  src={s.photo}
                  alt={s.name}
                  loading="lazy"
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-xl object-cover"
                />
                <span>
                  <span className="block text-sm font-semibold">{s.name}</span>
                  <span className="block text-xs text-muted-foreground">{s.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-hero-gradient px-6 py-14 text-center text-primary-foreground sm:px-12">
          <h2 className="text-3xl font-bold sm:text-4xl">Ready to give back?</h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
            Become a mentor, post an opening for your juniors, or support a scholarship campaign —
            it takes minutes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="gold">
              <Link to="/mentorship">Become a Mentor</Link>
            </Button>
            <Button asChild size="lg" variant="onDark">
              <Link to="/donations">Support a Campaign</Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
