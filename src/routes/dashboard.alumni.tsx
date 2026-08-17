import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase, CalendarDays, HandCoins, HeartHandshake, Pencil, Users } from "lucide-react";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/StatCard";
import { ActionModal } from "@/components/ActionModal";
import { alumni, events, mentorshipRequests, notifications, inr } from "@/data/mockData";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/alumni")({
  head: () => ({
    meta: [
      { title: "Alumni Dashboard — AlumniConnect" },
      {
        name: "description",
        content:
          "Manage your alumni profile, respond to mentorship requests, post referrals, register for reunions and track your giving.",
      },
      { property: "og:title", content: "Alumni Dashboard — AlumniConnect" },
      {
        property: "og:description",
        content: "Mentorship requests, referrals, events and giving in one place.",
      },
    ],
  }),
  component: AlumniDashboard,
});

function AlumniDashboard() {
  const me = alumni[0]!;
  const [modal, setModal] = useState<null | "profile" | "job">(null);
  const [requests, setRequests] = useState(mentorshipRequests);
  const upcoming = events.filter((e) => e.status === "upcoming").slice(0, 2);

  return (
    <SiteLayout>
      <section className="bg-hero-gradient text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center">
          <img
            src={me.photo}
            alt={me.name}
            className="h-20 w-20 rounded-2xl object-cover ring-2 ring-gold/60"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold">
              Alumni dashboard
            </p>
            <h1 className="mt-2 text-3xl font-bold">{me.name}</h1>
            <p className="mt-1 text-sm text-primary-foreground/75">
              {me.role} at {me.company} · Class of {me.gradYear} · {me.department}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="gold" onClick={() => setModal("profile")}>
              <Pencil /> Edit Profile
            </Button>
            <Button variant="onDark" onClick={() => setModal("job")}>
              <Briefcase /> Post a Job
            </Button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={HeartHandshake} label="Students mentored" value="14" hint="2 active" />
          <StatCard icon={Briefcase} label="Referrals given" value="9" hint="3 hired" />
          <StatCard icon={CalendarDays} label="Events attended" value="7" />
          <StatCard
            icon={HandCoins}
            label="Lifetime giving"
            value={inr(185000)}
            hint="Across 4 campaigns"
          />
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[2fr_1fr]">
          <section>
            <h2 className="text-xl font-bold">Mentorship requests</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Students asking for your time. Accepting is simulated in this demo.
            </p>
            <div className="mt-5 space-y-4">
              {requests.map((r) => (
                <article
                  key={r.id}
                  className="card-surface flex flex-wrap items-center justify-between gap-4 p-5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{r.student}</p>
                      <Badge variant={r.status === "Accepted" ? "default" : "secondary"}>
                        {r.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{r.year}</p>
                    <p className="mt-2 text-sm">
                      <span className="text-muted-foreground">Topic:</span> {r.topic}
                    </p>
                  </div>
                  {r.status === "Pending" ? (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => {
                          setRequests((prev) =>
                            prev.map((x) => (x.id === r.id ? { ...x, status: "Accepted" } : x)),
                          );
                          toast.success(`You are now mentoring ${r.student}`);
                        }}
                      >
                        Accept
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setRequests((prev) => prev.filter((x) => x.id !== r.id));
                          toast.info("Request declined");
                        }}
                      >
                        Decline
                      </Button>
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => toast.info("Chat is not part of this demo")}
                    >
                      Message
                    </Button>
                  )}
                </article>
              ))}
              {!requests.length && (
                <div className="card-surface p-10 text-center text-sm text-muted-foreground">
                  No pending requests right now.
                </div>
              )}
            </div>

            <h2 className="mt-12 text-xl font-bold">Your profile at a glance</h2>
            <div className="card-surface mt-5 p-6">
              <p className="text-sm text-muted-foreground">{me.about}</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Expertise
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {me.expertise.map((e) => (
                      <Badge key={e} variant="secondary">
                        {e}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Skills
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {me.skills.map((s) => (
                      <Badge key={s} variant="outline">
                        {s}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              <Button asChild variant="outline" className="mt-6">
                <Link to="/alumni/$alumniId" params={{ alumniId: me.id }}>
                  View public profile
                </Link>
              </Button>
            </div>
          </section>

          <aside className="space-y-6">
            <section className="card-surface p-6">
              <h2 className="flex items-center gap-2 text-base font-semibold">
                <CalendarDays className="h-4 w-4 text-primary" /> Invitations
              </h2>
              <ul className="mt-4 space-y-4">
                {upcoming.map((e) => (
                  <li key={e.id}>
                    <p className="text-sm font-semibold">{e.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {e.displayDate} · {e.location}
                    </p>
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline" className="mt-5 w-full">
                <Link to="/events">Browse events</Link>
              </Button>
            </section>

            <section className="card-surface p-6">
              <h2 className="flex items-center gap-2 text-base font-semibold">
                <Users className="h-4 w-4 text-primary" /> Activity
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

            <section className="card-surface p-6">
              <h2 className="text-base font-semibold">Give back</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Fund a scholarship for a student from your department.
              </p>
              <Button asChild variant="gold" className="mt-4 w-full">
                <Link to="/donations">View campaigns</Link>
              </Button>
            </section>
          </aside>
        </div>
      </div>

      <ActionModal
        open={modal === "profile"}
        onOpenChange={(o) => !o && setModal(null)}
        title="Edit your profile"
        description="Update how students and recruiters see you."
        fields={["name", "email", "message"]}
        confirmLabel="Save changes"
        successMessage="Profile updated (demo only)."
      />
      <ActionModal
        open={modal === "job"}
        onOpenChange={(o) => !o && setModal(null)}
        title="Post a job or internship"
        description="Share an opening at your company with students and alumni."
        fields={["name", "email", "message"]}
        confirmLabel="Publish opening"
        successMessage="Opening submitted for review (demo only)."
      />
    </SiteLayout>
  );
}
