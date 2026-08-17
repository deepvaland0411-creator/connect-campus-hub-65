import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  Briefcase,
  Building2,
  CheckCircle2,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  UserPlus,
} from "lucide-react";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { ActionModal } from "@/components/ActionModal";
import { alumni } from "@/data/mockData";
import { toast } from "sonner";

export const Route = createFileRoute("/alumni/$alumniId")({
  loader: ({ params }) => {
    const person = alumni.find((a) => a.id === params.alumniId);
    if (!person) throw notFound();
    return { person };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Profile unavailable — AlumniConnect" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const p = loaderData.person;
    const title = `${p.name} — ${p.role} at ${p.company} | AlumniConnect`;
    const description = `${p.name}, class of ${p.gradYear} (${p.department}). ${p.about}`;
    return {
      meta: [
        { title },
        { name: "description", content: description.slice(0, 155) },
        { property: "og:title", content: title },
        { property: "og:description", content: description.slice(0, 155) },
      ],
    };
  },
  notFoundComponent: ProfileNotFound,
  component: AlumniProfile,
});

function ProfileNotFound() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-3xl font-bold">Alumni profile not found</h1>
        <p className="mt-3 text-muted-foreground">
          This profile may have been removed from the directory.
        </p>
        <Button asChild className="mt-6">
          <Link to="/alumni">Back to directory</Link>
        </Button>
      </div>
    </SiteLayout>
  );
}

function AlumniProfile() {
  const { person } = Route.useLoaderData();
  const [mentorOpen, setMentorOpen] = useState(false);

  return (
    <SiteLayout>
      <section className="bg-hero-gradient text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <Link
            to="/alumni"
            className="inline-flex items-center gap-2 text-sm text-primary-foreground/75 hover:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to directory
          </Link>

          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end">
            <img
              src={person.photo}
              alt={person.name}
              width={128}
              height={128}
              className="h-28 w-28 rounded-3xl object-cover ring-4 ring-primary-foreground/20"
            />
            <div className="flex-1">
              <h1 className="text-3xl font-bold">{person.name}</h1>
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-primary-foreground/80">
                <span className="flex items-center gap-1.5">
                  <Briefcase className="h-4 w-4" /> {person.role}
                </span>
                <span className="flex items-center gap-1.5">
                  <Building2 className="h-4 w-4" /> {person.company}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" /> {person.location}
                </span>
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-gold">
                <GraduationCap className="h-4 w-4" /> Class of {person.gradYear} ·{" "}
                {person.department}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="gold"
                onClick={() =>
                  toast.success(`Connection request sent to ${person.name}`, {
                    description: "Demo action — nothing is stored.",
                  })
                }
              >
                <UserPlus /> Connect
              </Button>
              {person.mentor && (
                <Button variant="onDark" onClick={() => setMentorOpen(true)}>
                  Request Mentorship
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <section className="card-surface p-6">
            <h2 className="text-lg font-semibold">About</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{person.about}</p>
          </section>

          <section className="card-surface p-6">
            <h2 className="text-lg font-semibold">Career timeline</h2>
            <ol className="mt-5 space-y-6 border-l border-border pl-6">
              {person.timeline.map((t) => (
                <li key={`${t.year}-${t.company}`} className="relative">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-gold ring-4 ring-card" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {t.year}
                  </p>
                  <p className="mt-1 font-semibold">{t.role}</p>
                  <p className="text-sm text-muted-foreground">{t.company}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{t.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="card-surface p-6">
            <h2 className="text-lg font-semibold">Education</h2>
            <ul className="mt-4 space-y-4">
              {person.education.map((e) => (
                <li key={e.degree} className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold">{e.degree}</p>
                    <p className="text-sm text-muted-foreground">{e.school}</p>
                    <p className="text-xs text-muted-foreground">{e.years}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="card-surface p-6">
            <h2 className="text-base font-semibold">Skills</h2>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {person.skills.map((s) => (
                <span
                  key={s}
                  className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
          </section>

          <section className="card-surface p-6">
            <h2 className="text-base font-semibold">Mentorship</h2>
            {person.mentor ? (
              <>
                <p className="mt-3 flex items-center gap-2 text-sm text-teal">
                  <CheckCircle2 className="h-4 w-4" /> Available for mentorship
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Expertise: {person.expertise.join(", ")} · {person.experience} of experience.
                </p>
                <Button variant="gold" className="mt-4 w-full" onClick={() => setMentorOpen(true)}>
                  Request Mentorship
                </Button>
              </>
            ) : (
              <p className="mt-3 text-sm text-muted-foreground">
                Not accepting mentorship requests right now.
              </p>
            )}
          </section>

          <section className="card-surface p-6">
            <h2 className="text-base font-semibold">Contact</h2>
            <div className="mt-4 space-y-2">
              <Button asChild variant="outline" className="w-full justify-start">
                <a href={`mailto:${person.email}`}>
                  <Mail /> {person.email}
                </a>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <a href={person.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin /> LinkedIn profile
                </a>
              </Button>
            </div>
          </section>
        </aside>
      </div>

      <ActionModal
        open={mentorOpen}
        onOpenChange={setMentorOpen}
        title={`Request mentorship from ${person.name}`}
        description={`${person.role} at ${person.company}`}
        fields={["name", "email", "message"]}
        confirmLabel="Send Request"
        successMessage={`Mentorship request sent to ${person.name}`}
      />
    </SiteLayout>
  );
}
