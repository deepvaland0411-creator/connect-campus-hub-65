import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { GraduationCap, ShieldCheck, UserRound, Users } from "lucide-react";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — AlumniConnect" },
      {
        name: "description",
        content:
          "Sign in to AlumniConnect as a student, alumnus or administrator to access your dashboard. Demo login, no account required.",
      },
      { property: "og:title", content: "Sign in — AlumniConnect" },
      { property: "og:description", content: "Access your student, alumni or admin dashboard." },
    ],
  }),
  component: LoginPage,
});

const roles = [
  {
    key: "student",
    label: "Student",
    icon: UserRound,
    to: "/dashboard/student" as const,
    email: "kabir.sinha@sunrise.edu",
  },
  {
    key: "alumni",
    label: "Alumni",
    icon: Users,
    to: "/dashboard/alumni" as const,
    email: "aarav.mehta@example.com",
  },
  {
    key: "admin",
    label: "Admin",
    icon: ShieldCheck,
    to: "/admin" as const,
    email: "registrar@sunrise.edu",
  },
];

function LoginPage() {
  const [role, setRole] = useState(roles[0]!);
  const navigate = useNavigate();

  return (
    <SiteLayout>
      <div className="grid lg:min-h-[calc(100vh-4rem)] lg:grid-cols-2">
        <div className="hidden flex-col justify-center bg-hero-gradient p-12 text-primary-foreground lg:flex">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-gradient text-gold-foreground">
            <GraduationCap className="h-6 w-6" />
          </span>
          <h1 className="mt-8 text-4xl font-bold leading-tight">
            Welcome back to <span className="text-gold">AlumniConnect</span>
          </h1>
          <p className="mt-4 max-w-md text-primary-foreground/80">
            One login for the whole network — directory, mentorship, jobs, events and giving.
          </p>
          <ul className="mt-10 space-y-3 text-sm text-primary-foreground/75">
            <li>· 5,000+ verified alumni profiles</li>
            <li>· 500+ mentors accepting requests</li>
            <li>· Referral-first job & internship board</li>
          </ul>
        </div>

        <div className="flex items-center justify-center px-4 py-16 sm:px-8">
          <div className="w-full max-w-md">
            <h2 className="text-2xl font-bold">Sign in</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              This is a demo — pick a role and continue. No credentials are checked.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-2">
              {roles.map((r) => (
                <button
                  key={r.key}
                  onClick={() => setRole(r)}
                  className={`flex flex-col items-center gap-2 rounded-xl border p-3 text-xs font-semibold transition-colors ${
                    role.key === r.key
                      ? "border-primary bg-primary/8 text-primary"
                      : "border-border text-muted-foreground hover:bg-accent"
                  }`}
                >
                  <r.icon className="h-5 w-5" />
                  {r.label}
                </button>
              ))}
            </div>

            <form
              className="mt-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                toast.success(`Signed in as ${role.label}`, {
                  description: "Demo session — no authentication backend.",
                });
                navigate({ to: role.to });
              }}
            >
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={role.email} readOnly />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" defaultValue="demo1234" />
              </div>
              <Button type="submit" variant="gold" className="w-full">
                Continue as {role.label}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              New graduate?{" "}
              <Link to="/alumni" className="font-semibold text-primary hover:underline">
                Explore the directory
              </Link>
            </p>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
