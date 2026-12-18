import Image from "next/image";
import Link from "next/link";
import { appIcons, statusMeta } from "@/components/app-card";
import { GitHubIcon } from "@/components/icons";
import { Button, buttonVariants } from "@/components/ui/button";
import type { AppItem } from "@/data/apps";
import { cn } from "@/lib/utils";

const btn = "w-full sm:flex-1 md:flex-none";

export function AppShowcaseCard({ app }: { app: AppItem }) {
  const Icon = appIcons[app.icon];
  const meta = statusMeta[app.status];
  const learnMore = app.learnMoreUrl ?? `/apps/${app.slug}`;
  const external = learnMore.startsWith("http");
  const live = app.status === "published" && !!app.appStoreUrl;
  const details = [app.platform, ...(app.stack ?? [])];

  return (
    <article
      id={app.slug}
      className="grid scroll-mt-24 grid-cols-[auto_1fr] items-center gap-x-5 gap-y-6 rounded-[2rem] border border-border bg-card p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_10px_30px_rgba(0,0,0,0.05)] transition-shadow hover:shadow-[0_1px_2px_rgba(0,0,0,0.05),0_14px_40px_rgba(10,108,255,0.12)] sm:gap-x-8 sm:p-8 md:grid-cols-[auto_1fr_auto] md:gap-x-10 md:px-10 lg:px-12"
    >
      {/* App icon */}
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[22%] shadow-xl shadow-black/15 sm:h-28 sm:w-28 md:h-36 md:w-36">
        {app.iconImage ? (
          <Image
            src={app.iconImage}
            alt={`${app.name} app icon`}
            fill
            sizes="144px"
            className="object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={`${app.name} app icon`}
            className="grid h-full w-full place-items-center bg-[linear-gradient(135deg,hsl(216_100%_56%),hsl(216_100%_30%))] text-white"
          >
            <Icon className="h-1/2 w-1/2" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Text */}
      <div className="min-w-0">
        <h3 className="text-xl font-semibold tracking-tight sm:text-2xl md:text-3xl">
          {app.name}
        </h3>
        <p className="mt-2 text-base font-semibold text-primary sm:text-lg">
          {app.headline}
        </p>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
          {app.subheadline}
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          <strong className="font-semibold text-foreground">
            {meta.label}
          </strong>
          {details.map((d) => (
            <span key={d}> · {d}</span>
          ))}
        </p>
      </div>

      {/* Actions */}
      <div className="col-span-2 flex flex-col gap-3 sm:flex-row md:col-span-1 md:w-48 md:flex-col">
        {app.kind === "project" ? (
          app.githubUrl && (
            <a
              href={app.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "dark", size: "lg" }),
                btn,
              )}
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
            className={cn(buttonVariants({ variant: "dark", size: "lg" }), btn)}
          >
            Download
            <span className="sr-only">
              {" "}
              {app.name} on the App Store (opens in a new tab)
            </span>
          </a>
        ) : (
          <Button variant="dark" size="lg" disabled className={btn}>
            {meta.label === "Upcoming" ? "Upcoming" : "Coming soon"}
          </Button>
        )}

        {app.demoUrl && (
          <a
            href={app.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              btn,
            )}
          >
            {app.demoLabel ?? "Try it free"}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}

        {external ? (
          <a
            href={learnMore}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              btn,
            )}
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
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              btn,
            )}
          >
            Learn more
            <span className="sr-only"> about {app.name}, case study</span>
          </Link>
        )}
      </div>
    </article>
  );
}
