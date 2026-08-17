import { createFileRoute } from "@tanstack/react-router";
import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import { JobCard } from "@/components/JobCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { jobs } from "@/data/mockData";

export const Route = createFileRoute("/jobs")({
  head: () => ({
    meta: [
      { title: "Jobs & Internships — AlumniConnect" },
      {
        name: "description",
        content:
          "Referral-first job and internship board posted by alumni at Google, OpenAI, Goldman Sachs, Figma and more.",
      },
      { property: "og:title", content: "Jobs & Internships — AlumniConnect" },
      {
        property: "og:description",
        content: "Roles and internships shared directly by alumni hiring from campus.",
      },
    ],
  }),
  component: JobsPage,
});

const ALL = "all";
const jobLocations = Array.from(new Set(jobs.map((j) => j.location)));
const jobIndustries = Array.from(new Set(jobs.map((j) => j.industry)));
const experienceLevels = ["0-1 years", "1-3 years", "2-4 years", "2-5 years", "0-2 years"];

function JobsPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState(ALL);
  const [loc, setLoc] = useState(ALL);
  const [industry, setIndustry] = useState(ALL);
  const [exp, setExp] = useState(ALL);
  const [sort, setSort] = useState("recent");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = jobs.filter((j) => {
      const matchQ =
        !q || `${j.title} ${j.company} ${j.skills.join(" ")}`.toLowerCase().includes(q);
      return (
        matchQ &&
        (type === ALL || j.type === type) &&
        (loc === ALL || j.location === loc) &&
        (industry === ALL || j.industry === industry) &&
        (exp === ALL || j.experience === exp)
      );
    });
    return [...filtered].sort((a, b) =>
      sort === "company" ? a.company.localeCompare(b.company) : a.title.localeCompare(b.title),
    );
  }, [query, type, loc, industry, exp, sort]);

  const reset = () => {
    setQuery("");
    setType(ALL);
    setLoc(ALL);
    setIndustry(ALL);
    setExp(ALL);
  };

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Opportunities"
        title="Jobs & Internships"
        description="Openings shared by alumni who want to hire from their own campus. Apply with a referral note."
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="card-surface p-5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search roles, companies or skills..."
              className="h-11 pl-9"
            />
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <Select value={type} onValueChange={setType}>
              <SelectTrigger>
                <SelectValue placeholder="Job / Internship" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>Jobs & Internships</SelectItem>
                <SelectItem value="Full-time">Full-time</SelectItem>
                <SelectItem value="Internship">Internship</SelectItem>
              </SelectContent>
            </Select>

            <Select value={loc} onValueChange={setLoc}>
              <SelectTrigger>
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All Locations</SelectItem>
                {jobLocations.map((l) => (
                  <SelectItem key={l} value={l}>
                    {l}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={industry} onValueChange={setIndustry}>
              <SelectTrigger>
                <SelectValue placeholder="Industry" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All Industries</SelectItem>
                {jobIndustries.map((i) => (
                  <SelectItem key={i} value={i}>
                    {i}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={exp} onValueChange={setExp}>
              <SelectTrigger>
                <SelectValue placeholder="Experience" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>Any Experience</SelectItem>
                {experienceLevels.map((e) => (
                  <SelectItem key={e} value={e}>
                    {e}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger>
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Sort: Role (A-Z)</SelectItem>
                <SelectItem value="company">Sort: Company</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{results.length}</span> open positions
          </p>
          <Button variant="ghost" size="sm" onClick={reset}>
            <SlidersHorizontal /> Reset filters
          </Button>
        </div>

        {results.length ? (
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {results.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="card-surface mt-6 p-12 text-center">
            <p className="text-sm text-muted-foreground">
              No openings match those filters right now.
            </p>
            <Button className="mt-5" onClick={reset}>
              Reset filters
            </Button>
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
