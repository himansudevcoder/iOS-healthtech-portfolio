import Link from "next/link";
import { MapPin } from "lucide-react";
import { CurrentYear } from "@/components/current-year";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { nav, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-lg font-semibold">{site.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
              iOS developer building simple, private apps for health, wellness and longevity.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className="grid h-10 w-10 place-items-center rounded-full border border-white/25 hover:bg-white/10">
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className="grid h-10 w-10 place-items-center rounded-full border border-white/25 hover:bg-white/10 xl:hidden">
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="text-sm font-semibold">Explore</p>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              {nav.map((n) => (
                <li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal">
            <p className="text-sm font-semibold">Legal</p>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
              <li><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 sm:justify-end">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {site.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
