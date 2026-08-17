import { createFileRoute } from "@tanstack/react-router";
import { HandCoins, HeartHandshake, Users, TrendingUp } from "lucide-react";
import { useState } from "react";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ActionModal } from "@/components/ActionModal";
import { StatCard } from "@/components/StatCard";
import { campaigns, inr, recentDonors, type Campaign } from "@/data/mockData";

export const Route = createFileRoute("/donations")({
  head: () => ({
    meta: [
      { title: "Give Back — Alumni Fundraising Campaigns | AlumniConnect" },
      {
        name: "description",
        content:
          "Support scholarships, an AI & robotics lab, library renovation and sports facilities through transparent alumni fundraising campaigns.",
      },
      { property: "og:title", content: "Give Back — Alumni Fundraising Campaigns" },
      {
        property: "og:description",
        content: "Fund scholarships, labs and campus infrastructure.",
      },
    ],
  }),
  component: DonationsPage,
});

function DonationsPage() {
  const [active, setActive] = useState<Campaign | null>(null);
  const totalRaised = campaigns.reduce((s, c) => s + c.raised, 0);
  const totalDonors = campaigns.reduce((s, c) => s + c.donors, 0);

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Give Back"
        title="Fund the next generation"
        description="Every rupee goes to a named campaign with public progress. Donations here are simulated for this demo."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={HandCoins}
            label="Total raised"
            value={inr(totalRaised)}
            hint="This academic year"
          />
          <StatCard
            icon={Users}
            label="Donors"
            value={totalDonors.toLocaleString("en-IN")}
            hint="Alumni & friends"
          />
          <StatCard
            icon={HeartHandshake}
            label="Active campaigns"
            value={String(campaigns.length)}
          />
          <StatCard icon={TrendingUp} label="Scholarships funded" value="132" hint="Since 2019" />
        </div>

        <h2 className="mt-14 text-2xl font-bold">Active campaigns</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {campaigns.map((c) => {
            const pct = Math.min(100, Math.round((c.raised / c.goal) * 100));
            return (
              <article key={c.id} className="card-surface hover-lift overflow-hidden">
                <div className="h-28" style={{ backgroundImage: c.gradient }} />
                <div className="p-6">
                  <h3 className="text-lg font-semibold">{c.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{c.description}</p>

                  <div className="mt-5">
                    <div className="flex items-end justify-between text-sm">
                      <span className="font-display text-xl font-bold">{inr(c.raised)}</span>
                      <span className="text-muted-foreground">of {inr(c.goal)}</span>
                    </div>
                    <Progress value={pct} className="mt-2 h-2.5" />
                    <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                      <span>
                        {pct}% funded · {c.donors} donors
                      </span>
                      <span>Closes {c.deadline}</span>
                    </div>
                  </div>

                  <Button variant="gold" className="mt-5 w-full" onClick={() => setActive(c)}>
                    Donate Now
                  </Button>
                </div>
              </article>
            );
          })}
        </div>

        <section className="card-surface mt-14 p-6">
          <h2 className="text-xl font-bold">Recent donors</h2>
          <ul className="mt-5 divide-y divide-border">
            {recentDonors.map((d) => (
              <li
                key={`${d.name}-${d.when}`}
                className="flex flex-wrap items-center justify-between gap-2 py-3.5"
              >
                <div>
                  <p className="text-sm font-semibold">{d.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {d.campaign} · {d.when}
                  </p>
                </div>
                <span className="font-display text-sm font-bold text-teal">{inr(d.amount)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <ActionModal
        open={active !== null}
        onOpenChange={(o) => !o && setActive(null)}
        title={active ? `Donate to ${active.title}` : "Donate"}
        description="Choose an amount. This demo does not process real payments."
        fields={["name", "email", "amount"]}
        confirmLabel="Confirm Donation"
        successMessage={
          active ? `Thank you! Your gift to ${active.title} is recorded.` : "Thank you!"
        }
      />
    </SiteLayout>
  );
}
