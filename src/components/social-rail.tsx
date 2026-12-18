import { LinkedInIcon } from "@/components/icons";
import { site } from "@/data/site";

// Fixed LinkedIn link on the left edge (large screens only).
export function SocialRail() {
  return (
    <aside aria-label="Social" className="fixed bottom-0 left-5 z-30 hidden flex-col items-center gap-4 xl:flex">
      <a
        href={site.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Himansu Naik on LinkedIn (opens in a new tab)"
        className="grid h-10 w-10 place-items-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary"
      >
        <LinkedInIcon className="h-4 w-4" />
      </a>
      <span aria-hidden="true" className="h-24 w-px bg-border" />
    </aside>
  );
}
