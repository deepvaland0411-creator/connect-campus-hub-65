import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, CalendarDays, HandCoins, Users } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AdminLayout } from "@/components/Sidebar";
import { StatCard } from "@/components/StatCard";
import { Badge } from "@/components/ui/badge";
import {
  alumniByDepartment,
  alumniByIndustry,
  alumniByYear,
  campaigns,
  engagementTrend,
  events,
  inr,
  jobs,
  recentRegistrations,
} from "@/data/mockData";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Console — Alumni Analytics & Management" },
      {
        name: "description",
        content:
          "Alumni office console: registration trends, department and industry distribution, engagement analytics, event and fundraising oversight.",
      },
      { property: "og:title", content: "Admin Console — Alumni Analytics" },
      {
        property: "og:description",
        content: "Registrations, engagement trends and fundraising oversight.",
      },
    ],
  }),
  component: AdminDashboard,
});

const pieColors = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--chart-6, var(--chart-1))",
];

const chartTooltip = {
  contentStyle: {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: "12px",
    fontSize: "12px",
    color: "var(--card-foreground)",
  },
} as const;

function AdminDashboard() {
  const totalRaised = campaigns.reduce((s, c) => s + c.raised, 0);

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold">Overview</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Network health for the 2026 academic year. All figures are demo data.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Registered alumni" value="5,460" hint="+184 this month" />
        <StatCard
          icon={CalendarDays}
          label="Events this year"
          value={String(events.length * 4)}
          hint="82% attendance"
        />
        <StatCard
          icon={Briefcase}
          label="Open postings"
          value={String(jobs.length)}
          hint="41 referrals made"
        />
        <StatCard
          icon={HandCoins}
          label="Funds raised"
          value={inr(totalRaised)}
          hint={`${campaigns.length} active campaigns`}
        />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <section className="card-surface p-6">
          <h2 className="text-base font-semibold">Alumni by graduation year</h2>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={alumniByYear}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="year" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip {...chartTooltip} />
                <Bar dataKey="count" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="card-surface p-6">
          <h2 className="text-base font-semibold">Engagement trend</h2>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={engagementTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip {...chartTooltip} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line
                  type="monotone"
                  dataKey="logins"
                  stroke="var(--chart-1)"
                  strokeWidth={2.5}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="events"
                  stroke="var(--chart-2)"
                  strokeWidth={2.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="card-surface p-6">
          <h2 className="text-base font-semibold">Department distribution</h2>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={alumniByDepartment}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={95}
                  paddingAngle={3}
                >
                  {alumniByDepartment.map((d, i) => (
                    <Cell key={d.name} fill={pieColors[i % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip {...chartTooltip} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="card-surface p-6">
          <h2 className="text-base font-semibold">Industry distribution</h2>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={alumniByIndustry} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis type="number" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                  width={110}
                />
                <Tooltip {...chartTooltip} />
                <Bar dataKey="value" fill="var(--chart-2)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="card-surface mt-8 overflow-hidden">
        <div className="p-6">
          <h2 className="text-base font-semibold">Recent registrations</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Newest alumni accounts awaiting or completing verification.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-muted/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-6 py-3 font-semibold">Name</th>
                <th className="px-6 py-3 font-semibold">Batch</th>
                <th className="px-6 py-3 font-semibold">Department</th>
                <th className="px-6 py-3 font-semibold">Joined</th>
                <th className="px-6 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentRegistrations.map((r) => (
                <tr key={r.name}>
                  <td className="px-6 py-3.5 font-medium">{r.name}</td>
                  <td className="px-6 py-3.5 text-muted-foreground">{r.year}</td>
                  <td className="px-6 py-3.5 text-muted-foreground">{r.department}</td>
                  <td className="px-6 py-3.5 text-muted-foreground">{r.joined}</td>
                  <td className="px-6 py-3.5">
                    <Badge variant={r.status === "Verified" ? "default" : "secondary"}>
                      {r.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-2">
        <div className="card-surface p-6">
          <h2 className="text-base font-semibold">Campaign progress</h2>
          <ul className="mt-5 space-y-4">
            {campaigns.map((c) => {
              const pct = Math.min(100, Math.round((c.raised / c.goal) * 100));
              return (
                <li key={c.id}>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{c.title}</span>
                    <span className="text-muted-foreground">{pct}%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-gold-gradient"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {inr(c.raised)} of {inr(c.goal)} · {c.donors} donors
                  </p>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="card-surface p-6">
          <h2 className="text-base font-semibold">Upcoming events</h2>
          <ul className="mt-5 divide-y divide-border">
            {events
              .filter((e) => e.status === "upcoming")
              .map((e) => (
                <li key={e.id} className="flex items-center justify-between gap-3 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{e.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {e.displayDate} · {e.location}
                    </p>
                  </div>
                  <Badge variant="secondary">{e.category}</Badge>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </AdminLayout>
  );
}
