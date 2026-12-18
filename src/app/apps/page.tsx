import type { Metadata } from "next";
import { AppCard } from "@/components/app-card";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/motion";
import { PageHeader } from "@/components/page-header";
import { apps } from "@/data/apps";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Apps",
  description:
    "iOS health, wellness and longevity apps and projects by Himansu Naik. See what is on the App Store, what is coming soon and what is in the lab.",
  alternates: { canonical: "/apps" },
};

const groups = [
  {
    id: "app-store",
    title: "On the App Store",
    empty: "No apps are live yet. The first one is on the way.",
    items: apps.filter(
      (a) => a.kind === "app-store" && a.status === "published",
    ),
  },
  {
    id: "upcoming",
    title: "Upcoming apps",
    empty: "",
    items: apps.filter(
      (a) => a.kind === "app-store" && a.status !== "published",
    ),
  },
  {
    id: "projects",
    title: "Projects",
    empty: "",
    items: apps.filter((a) => a.kind === "project"),
  },
];

export default function AppsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: apps.map((a, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "SoftwareApplication",
              name: a.name,
              description: `${a.headline} ${a.subheadline}`,
              applicationCategory: "HealthApplication",
              operatingSystem: a.platform,
              author: { "@type": "Person", name: site.name },
              ...(a.appStoreUrl ? { url: a.appStoreUrl } : {}),
            },
          })),
        }}
      />
      <PageHeader
        title="Apps and projects"
        intro="Health and wellness apps I design and build with SwiftUI, from App Store releases to experiments."
      />
      <div className="container space-y-20 py-16">
        {groups
          .filter((g) => g.items.length > 0 || g.empty)
          .map((g) => (
            <section key={g.id} aria-labelledby={`h-${g.id}`}>
              <h2
                id={`h-${g.id}`}
                className="text-2xl font-semibold tracking-tight"
              >
                {g.title}
              </h2>
              {g.items.length === 0 ? (
                <p className="mt-4 rounded-2xl border border-dashed border-border p-8 text-muted-foreground">
                  {g.empty}
                </p>
              ) : (
                <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {g.items.map((app, i) => (
                    <Reveal key={app.slug} delay={i * 0.06}>
                      <AppCard app={app} />
                    </Reveal>
                  ))}
                </div>
              )}
            </section>
          ))}
      </div>
    </>
  );
}
