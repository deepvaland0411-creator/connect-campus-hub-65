import { createFileRoute } from "@tanstack/react-router";
import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import { AlumniCard } from "@/components/AlumniCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { alumni, departments, gradYears, industries, locations } from "@/data/mockData";

export const Route = createFileRoute("/alumni/")({
  head: () => ({
    meta: [
      { title: "Alumni Directory — AlumniConnect" },
      {
        name: "description",
        content:
          "Search and filter alumni by graduation year, department, location and industry. View profiles and connect instantly.",
      },
      { property: "og:title", content: "Alumni Directory — AlumniConnect" },
      {
        property: "og:description",
        content: "Search 5,000+ alumni by batch, department, city and industry.",
      },
    ],
  }),
  component: AlumniDirectory,
});

const ALL = "all";

function AlumniDirectory() {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState(ALL);
  const [dept, setDept] = useState(ALL);
  const [loc, setLoc] = useState(ALL);
  const [industry, setIndustry] = useState(ALL);
  const [sort, setSort] = useState("name");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = alumni.filter((a) => {
      const matchQ =
        !q ||
        [a.name, a.company, a.role, a.department, a.location, ...a.skills]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return (
        matchQ &&
        (year === ALL || String(a.gradYear) === year) &&
        (dept === ALL || a.department === dept) &&
        (loc === ALL || a.location === loc) &&
        (industry === ALL || a.industry === industry)
      );
    });
    return [...filtered].sort((a, b) => {
      if (sort === "recent") return b.gradYear - a.gradYear;
      if (sort === "oldest") return a.gradYear - b.gradYear;
      if (sort === "company") return a.company.localeCompare(b.company);
      return a.name.localeCompare(b.name);
    });
  }, [query, year, dept, loc, industry, sort]);

  const reset = () => {
    setQuery("");
    setYear(ALL);
    setDept(ALL);
    setLoc(ALL);
    setIndustry(ALL);
    setSort("name");
  };

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Directory"
        title="Alumni Directory"
        description="Browse graduates across batches, departments, cities and industries. Every profile is mock data for this demo."
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="card-surface p-5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, company, role or skill..."
              className="h-11 pl-9"
            />
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <Select value={year} onValueChange={setYear}>
              <SelectTrigger>
                <SelectValue placeholder="Graduation Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All Years</SelectItem>
                {gradYears.map((y) => (
                  <SelectItem key={y} value={String(y)}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={dept} onValueChange={setDept}>
              <SelectTrigger>
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All Departments</SelectItem>
                {departments.map((d) => (
                  <SelectItem key={d} value={d}>
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={loc} onValueChange={setLoc}>
              <SelectTrigger>
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All Locations</SelectItem>
                {locations.map((l) => (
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
                {industries.map((i) => (
                  <SelectItem key={i} value={i}>
                    {i}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Sort: Name (A-Z)</SelectItem>
                <SelectItem value="recent">Sort: Newest batch</SelectItem>
                <SelectItem value="oldest">Sort: Oldest batch</SelectItem>
                <SelectItem value="company">Sort: Company</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{results.length}</span> of{" "}
            {alumni.length} alumni
          </p>
          <Button variant="ghost" size="sm" onClick={reset}>
            <SlidersHorizontal /> Reset filters
          </Button>
        </div>

        {results.length === 0 ? (
          <div className="card-surface mt-6 p-12 text-center">
            <h2 className="text-lg font-semibold">No alumni match those filters</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Try a broader search or reset the filters.
            </p>
            <Button className="mt-5" onClick={reset}>
              Reset filters
            </Button>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((person) => (
              <AlumniCard key={person.id} person={person} />
            ))}
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
