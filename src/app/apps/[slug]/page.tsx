import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { appIcons, statusMeta } from "@/components/app-card";
import { GitHubIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { apps } from "@/data/apps";
import { caseStudies } from "@/data/case-studies";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import { Info } from "lucide-react";

export const dynamicParams = false;

export function generateStaticParams() {
  return apps.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = apps.find((a) => a.slug === slug);
  if (!app) return {};
  const cs = caseStudies[slug];
  const description = cs
    ? `${cs.tagline} ${cs.overview}`
    : `${app.headline} ${app.subheadline}`;
  return {
    title: `${app.name} case study`,
    description,
    alternates: { canonical: `/apps/${app.slug}` },
    openGraph: {
      type: "article",
      title: `${app.name}: ${app.headline}`,
      description,
    },
  };
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28">
        <h2 id={`${id}-h`} className="text-2xl font-semibold tracking-tight">
          {title}
        </h2>
        <div className="mt-5">{children}</div>
      </section>
    </Reveal>
  );
}

export default async function AppCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = apps.findIndex((a) => a.slug === slug);
  if (index === -1) notFound();
  const app = apps[index];
  const cs = caseStudies[slug];
  const Icon = appIcons[app.icon];
  const meta = statusMeta[app.status];
  const live = app.status === "published" && !!app.appStoreUrl;
  const prev = apps[(index - 1 + apps.length) % apps.length];
  const next = apps[(index + 1) % apps.length];

  const toc = cs
    ? [
        { id: "overview", label: "Overview", show: true },
        { id: "features", label: "Key features", show: !!cs.features?.length },
        { id: "decisions", label: "Decisions", show: true },
        { id: "stack", label: "Tech and architecture", show: true },
        { id: "screens", label: "Screens", show: true },
        { id: "next", label: "What comes next", show: !!cs.next?.length },
      ].filter((t) => t.show)
    : [];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareApplication",
              name: app.name,
              description: cs
                ? `${cs.tagline} ${cs.overview}`
                : `${app.headline} ${app.subheadline}`,
              applicationCategory: "HealthApplication",
              operatingSystem: app.platform,
              author: { "@type": "Person", name: site.name, url: site.url },
              ...(app.appStoreUrl ? { url: app.appStoreUrl } : {}),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: site.url,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Apps",
                  item: `${site.url}/apps`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: app.name,
                  item: `${site.url}/apps/${app.slug}`,
                },
              ],
            },
          ],
        }}
      />

      {/* Header */}
      <div className="bg-blue-900 text-white">
        <div className="container grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <nav aria-label="Breadcrumb">
              <Link
                href="/apps"
                className="text-sm text-white/70 hover:text-white"
              >
                Apps
              </Link>
              <span aria-hidden="true" className="mx-2 text-white/40">
                /
              </span>
              <span aria-current="page" className="text-sm text-white">
                {app.name}
              </span>
            </nav>
            <div className="mt-6">
              <Badge
                variant={meta.variant === "success" ? "success" : "outline"}
                className={
                  meta.variant === "success"
                    ? ""
                    : "border-white/40 bg-white/10 text-white"
                }
              >
                {meta.label}
              </Badge>
            </div>
            <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              {app.name}
            </h1>
            <p className="mt-3 text-xl text-white/90">
              {cs?.tagline ?? app.headline}
            </p>
            <p className="mt-3 max-w-xl leading-relaxed text-white/70">
              {app.subheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {app.kind === "project" ? (
                app.githubUrl && (
                  <a
                    href={app.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: "light" }))}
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
                  className={cn(buttonVariants({ variant: "light" }))}
                >
                  Download
                  <span className="sr-only">
                    {" "}
                    {app.name} on the App Store (opens in a new tab)
                  </span>
                </a>
              ) : (
                <Button variant="light" disabled>
                  {meta.label === "Upcoming" ? "Upcoming" : "Coming soon"}
                </Button>
              )}
              <Link
                href="/contact"
                className={cn(buttonVariants({ variant: "outlineLight" }))}
              >
                Give feedback
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-[16/10] w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-[radial-gradient(circle_at_30%_20%,hsl(216_100%_46%/0.65),transparent_65%)]">
            {app.image ? (
              <Image
                src={app.image}
                alt={`${app.name} app screenshot`}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            ) : (
              <div
                className="grid h-full place-items-center"
                aria-hidden="true"
              >
                <span className="grid h-20 w-20 place-items-center rounded-3xl bg-white text-primary">
                  <Icon className="h-10 w-10" />
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick facts */}
      <div className="border-b border-border">
        <dl className="container grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
          <Fact label="Role" value={cs?.role ?? "Design and development"} />
          <Fact label="Platform" value={app.platform} />
          <Fact label="Status" value={meta.label} />
          <Fact
            label="Built with"
            value={
              (cs?.stack ?? app.stack ?? []).slice(0, 3).join(", ") ||
              "Swift, SwiftUI"
            }
          />
        </dl>
      </div>

      {!cs ? (
        <div className="container max-w-3xl py-16">
          <p className="text-lg text-muted-foreground">{app.subheadline}</p>
          <p className="mt-4 text-muted-foreground">
            The full case study is coming soon.
          </p>
        </div>
      ) : (
        <div className="container grid gap-12 py-14 lg:grid-cols-[200px_1fr] lg:py-20">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-sm font-semibold">On this page</p>
              <ul className="mt-3 space-y-1 border-l border-border">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-muted-foreground hover:border-primary hover:text-primary"
                    >
                      {t.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="max-w-3xl space-y-16">
            <Section id="overview" title="Overview">
              <p className="text-lg leading-8 text-muted-foreground">
                {cs.overview}
              </p>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {[
                  { h: "The problem", t: cs.problem },
                  { h: "The goal", t: cs.goal },
                  { h: "The solution", t: cs.solution },
                ].map((c) => (
                  <div
                    key={c.h}
                    className="rounded-2xl border border-border border-t-4 border-t-primary bg-card p-5"
                  >
                    <h3 className="font-semibold">{c.h}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {c.t}
                    </p>
                  </div>
                ))}
              </div>
            </Section>

            {cs.features && cs.features.length > 0 && (
              <Section id="features" title="Key features">
                <ul className="grid gap-4 sm:grid-cols-2">
                  {cs.features.map((f) => (
                    <li key={f.title} className="rounded-2xl bg-muted p-5">
                      <h3 className="font-semibold">{f.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {f.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            <Section id="decisions" title="Decisions that shaped it">
              <dl className="divide-y divide-border border-y border-border">
                {cs.decisions.map((d) => (
                  <div
                    key={d.title}
                    className="grid gap-1 py-5 md:grid-cols-[220px_1fr] md:gap-6"
                  >
                    <dt className="font-semibold">{d.title}</dt>
                    <dd className="leading-relaxed text-muted-foreground">
                      {d.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section id="stack" title="Tech and architecture">
              <ul
                className="flex flex-wrap gap-2"
                aria-label="Technologies used"
              >
                {cs.stack.map((s) => (
                  <li key={s}>
                    <Badge>{s}</Badge>
                  </li>
                ))}
              </ul>
              {cs.architecture && (
                <p className="mt-5 leading-relaxed text-muted-foreground">
                  {cs.architecture}
                </p>
              )}
            </Section>

            <Section id="screens" title="Screens">
              {cs.video && (
                <div className="mb-6 aspect-video overflow-hidden rounded-2xl border border-border">
                  <iframe
                    src={`https://www.loom.com/embed/${cs.video.id}`}
                    title={cs.video.title}
                    loading="lazy"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
              )}
              {cs.screenshots?.length ? (
                <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
                  {cs.screenshots.map((s) => (
                    <li key={s.src}>
                      <figure>
                        <Image
                          src={s.src}
                          alt={s.alt}
                          width={600}
                          height={1300}
                          sizes="(min-width: 768px) 220px, 45vw"
                          className="h-auto w-full rounded-2xl border border-border"
                        />
                        {s.caption && (
                          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
                            {s.caption}
                          </figcaption>
                        )}
                      </figure>
                    </li>
                  ))}
                </ul>
              ) : (
                <div
                  className="grid grid-cols-3 gap-4"
                  role="img"
                  aria-label="Screenshots will be added here"
                >
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="grid aspect-[9/19] place-items-center rounded-3xl border-2 border-dashed border-border bg-muted/60 p-3 text-center text-xs text-muted-foreground"
                    >
                      Screenshot {i + 1}
                    </div>
                  ))}
                </div>
              )}
            </Section>

            {cs.next && cs.next.length > 0 && (
              <Section id="next" title="What comes next">
                <ul className="list-disc space-y-2 pl-6 leading-relaxed text-muted-foreground marker:text-primary">
                  {cs.next.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </Section>
            )}

            {cs.note && (
              <p
                role="note"
                className="flex gap-3 rounded-xl border-l-4 border-primary bg-primary/5 p-5 text-sm leading-relaxed"
              >
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                {cs.note}
              </p>
            )}
          </div>
        </div>
      )}

      {/* More apps */}
      <nav
        aria-label="More apps"
        className="border-t border-border bg-muted/50"
      >
        <div className="container grid gap-4 py-10 sm:grid-cols-2">
          <Link
            href={`/apps/${prev.slug}`}
            className="rounded-2xl border border-border bg-background p-5 transition-colors hover:border-primary"
          >
            <span className="text-xs text-muted-foreground">Previous</span>
            <span className="mt-1 block font-semibold">{prev.name}</span>
          </Link>
          <Link
            href={`/apps/${next.slug}`}
            className="rounded-2xl border border-border bg-background p-5 transition-colors hover:border-primary sm:text-right"
          >
            <span className="text-xs text-muted-foreground">Next</span>
            <span className="mt-1 block font-semibold">{next.name}</span>
          </Link>
        </div>
      </nav>
    </>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-medium">{value}</dd>
    </div>
  );
}
