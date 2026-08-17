import { Link } from "@tanstack/react-router";
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  UserRound,
  CalendarDays,
  Briefcase,
  HeartHandshake,
  HandCoins,
  FileBarChart,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";

const items = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "alumni", label: "Alumni", icon: Users },
  { key: "students", label: "Students", icon: UserRound },
  { key: "events", label: "Events", icon: CalendarDays },
  { key: "jobs", label: "Jobs", icon: Briefcase },
  { key: "mentorship", label: "Mentorship", icon: HeartHandshake },
  { key: "donations", label: "Donations", icon: HandCoins },
  { key: "reports", label: "Reports", icon: FileBarChart },
  { key: "settings", label: "Settings", icon: Settings },
];

export function AdminLayout({ children }: { children: ReactNode }) {
  const [active, setActive] = useState("dashboard");
  const [open, setOpen] = useState(false);

  const nav = (
    <nav className="space-y-1">
      {items.map((item) => (
        <button
          key={item.key}
          onClick={() => {
            setActive(item.key);
            setOpen(false);
            if (item.key !== "dashboard")
              toast.info(`${item.label} module`, { description: "Demo view — mock data only." });
          }}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
            active === item.key
              ? "bg-sidebar-primary text-sidebar-primary-foreground"
              : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          }`}
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </button>
      ))}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-64 shrink-0 flex-col bg-sidebar p-4 lg:flex">
        <Link to="/" className="mb-6 flex items-center gap-2.5 px-1 text-sidebar-foreground">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-gradient text-gold-foreground">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="font-display text-base font-bold">AlumniConnect</span>
        </Link>
        {nav}
        <div className="mt-auto rounded-xl bg-sidebar-accent p-3 text-xs text-sidebar-foreground/80">
          Signed in as <span className="font-semibold">Registrar Admin</span>
        </div>
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="relative flex w-64 flex-col bg-sidebar p-4">
            <div className="mb-6 flex items-center justify-between text-sidebar-foreground">
              <span className="font-display text-base font-bold">AlumniConnect</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            {nav}
          </aside>
        </div>
      )}

      <div className="min-w-0 flex-1">
        <header className="flex h-16 items-center gap-3 border-b border-border bg-card px-4 lg:px-8">
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <p className="font-display text-sm font-semibold capitalize">{active}</p>
            <p className="text-xs text-muted-foreground">Admin console · Sunrise Institute</p>
          </div>
          <Link
            to="/"
            className="ml-auto text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Back to site
          </Link>
        </header>
        <div className="p-4 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
