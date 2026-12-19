import Link from "next/link";
import {
  Building2,
  Droplets,
  Footprints,
  HeartPulse,
  Pill,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { GitHubIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import type { AppIcon, AppItem, AppStatus } from "@/data/apps";
import { cn } from "@/lib/utils";

export const appIcons: Record<AppIcon, LucideIcon> = {
  water: Droplets,
  pill: Pill,
  vitals: HeartPulse,
  walk: Footprints,
  building: Building2,
  sparkles: Sparkles,
};

export const statusMeta: Record<
  AppStatus,
  { label: string; variant: "success" | "default" | "outline" }
> = {
  published: { label: "Listed on the App Store", variant: "success" },
  upcoming: { label: "Upcoming", variant: "default" },
  "coming-soon": { label: "Coming soon", variant: "outline" },
};

export function AppCard({ app }: { app: AppItem }) {
  const Icon = appIcons[app.icon];
  const meta = statusMeta[app.status];
  const learnMore = app.learnMoreUrl ?? `/apps/${app.slug}`;
  const external = learnMore.startsWith("http");
  const live = app.status === "published" && !!app.appStoreUrl;

  return (
    <article
      id={app.slug}
      className="flex h-full scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg hover:shadow-primary/5"
    >
      <div className="relative aspect-[16/10] bg-ink">
        {app.image ? (
          <Image
            src={app.image}
            alt={`${app.name} app screenshot`}
            fill
            sizes="(min-width: 1024px) 380px, 90vw"
            className="object-cover"
          />
        ) : (
          <div
            className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_20%,hsl(216_100%_46%/0.6),transparent_65%)]"
            aria-hidden="true"
          >
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-primary">
              <Icon className="h-8 w-8" />
            </span>
          </div>
        )}
        <Badge
          variant={meta.variant}
          className={cn(
            "absolute left-4 top-4",
            meta.variant === "outline" && "border-white/40 bg-white text-ink",
          )}
        >
          {meta.label}
        </Badge>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold tracking-tight">{app.name}</h3>
        <p className="mt-1 font-medium">{app.headline}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {app.subheadline}
        </p>

        <ul
          className="mt-4 flex flex-wrap gap-2"
          aria-label="Platform and technology"
        >
          <li>
            <Badge variant="outline">{app.platform}</Badge>
          </li>
          {app.stack?.map((s) => (
            <li key={s}>
              <Badge variant="outline">{s}</Badge>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {app.kind === "project" ? (
            app.githubUrl && (
              <a
                href={app.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ size: "sm" }))}
              >
                <GitHubIcon className="h-4 w-4" /> View code
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )
          ) : live ? (
            <a
              href={app.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "sm" }))}
            >
              Download
              <span className="sr-only">
                {" "}
                {app.name} on the App Store (opens in a new tab)
              </span>
            </a>
          ) : (
            <Button size="sm" disabled>
              {meta.label === "Upcoming" ? "Upcoming" : "Coming soon"}
            </Button>
          )}
          {external ? (
            <a
              href={learnMore}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "sm", variant: "outline" }))}
            >
              Learn more
              <span className="sr-only">
                {" "}
                about {app.name} (opens in a new tab)
              </span>
            </a>
          ) : (
            <Link
              href={learnMore}
              className={cn(buttonVariants({ size: "sm", variant: "outline" }))}
            >
              Learn more
              <span className="sr-only"> about {app.name}, case study</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
