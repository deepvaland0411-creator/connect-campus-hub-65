import { Link } from "@tanstack/react-router";
import { GraduationCap, Mail, MapPin, Phone, Linkedin, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-gradient text-gold-foreground">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-bold">AlumniConnect</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">
            The official alumni network of Sunrise Institute of Technology. Connect. Grow. Give
            Back.
          </p>
          <div className="mt-5 flex gap-3">
            {[Linkedin, Twitter, Facebook].map((Icon, i) => (
              <span
                key={i}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20"
              >
                <Icon className="h-4 w-4" />
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold">Explore</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
            <li>
              <Link to="/alumni" className="hover:text-primary-foreground">
                Alumni Directory
              </Link>
            </li>
            <li>
              <Link to="/events" className="hover:text-primary-foreground">
                Events
              </Link>
            </li>
            <li>
              <Link to="/jobs" className="hover:text-primary-foreground">
                Jobs & Internships
              </Link>
            </li>
            <li>
              <Link to="/mentorship" className="hover:text-primary-foreground">
                Mentorship
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold">Community</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
            <li>
              <Link to="/donations" className="hover:text-primary-foreground">
                Give Back
              </Link>
            </li>
            <li>
              <Link to="/dashboard/student" className="hover:text-primary-foreground">
                Student Dashboard
              </Link>
            </li>
            <li>
              <Link to="/dashboard/alumni" className="hover:text-primary-foreground">
                Alumni Dashboard
              </Link>
            </li>
            <li>
              <Link to="/admin" className="hover:text-primary-foreground">
                Admin Console
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> Sunrise Institute of Technology,
              Pune 411045
            </li>
            <li className="flex gap-2.5">
              <Mail className="h-4 w-4 shrink-0" /> alumni@sunrise.edu
            </li>
            <li className="flex gap-2.5">
              <Phone className="h-4 w-4 shrink-0" /> +91 20 4000 1200
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 px-4 py-5 text-center text-xs text-primary-foreground/60">
        © 2026 AlumniConnect · Sunrise Institute of Technology. Demo project with mock data.
      </div>
    </footer>
  );
}
