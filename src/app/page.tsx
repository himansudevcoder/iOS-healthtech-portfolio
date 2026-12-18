import Link from "next/link";
import { AppCard } from "@/components/app-card";
import { ArticleCard } from "@/components/article-card";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
import { appsInProgress, appsShipped, featuredApps, projectsCount } from "@/data/apps";
import { sortedArticles } from "@/data/articles";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <>
      <Hero stats={{ shipped: appsShipped, inProgress: appsInProgress, projects: projectsCount }} />

      {/* Answer-first summary: helps search and AI answer engines quote the page accurately */}
      <section aria-labelledby="who" className="border-y border-border bg-muted/50">
        <div className="container py-12">
          <h2 id="who" className="text-2xl font-semibold tracking-tight">Who is Himansu Naik?</h2>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {site.name} is an iOS developer from {site.location}. He works {site.employer} and builds health, wellness and longevity apps with Swift, SwiftUI and SwiftData. He writes about what he learns on Substack.
          </p>
        </div>
      </section>

      <section aria-labelledby="featured" className="container py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="featured" className="text-3xl font-semibold tracking-tight">Featured apps</h2>
            <p className="mt-2 max-w-xl text-muted-foreground">Small apps for daily habits, built with care for privacy and accessibility.</p>
          </div>
          <Link href="/apps" className={cn(buttonVariants({ variant: "outline" }))}>See all apps</Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredApps.map((app, i) => (
            <Reveal key={app.slug} delay={i * 0.07}><AppCard app={app} /></Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="latest" className="border-t border-border">
        <div className="container py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="latest" className="text-3xl font-semibold tracking-tight">Latest learnings</h2>
              <p className="mt-2 max-w-xl text-muted-foreground">Notes on iOS development, health tech and longevity.</p>
            </div>
            <Link href="/articles" className={cn(buttonVariants({ variant: "outline" }))}>All articles</Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sortedArticles.slice(0, 3).map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.07}><ArticleCard article={a} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="cta" className="bg-blue-900 text-white">
        <div className="container flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="cta" className="max-w-xl text-3xl font-semibold tracking-tight">Building in health tech? Let&apos;s talk.</h2>
            <p className="mt-2 text-white/70">Open to collaborations, feedback and new ideas.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className={cn(buttonVariants({ variant: "light", size: "lg" }))}>Email me</a>
            <Link href="/contact" className={cn(buttonVariants({ variant: "outlineLight", size: "lg" }))}>Contact page</Link>
          </div>
        </div>
      </section>
    </>
  );
}
