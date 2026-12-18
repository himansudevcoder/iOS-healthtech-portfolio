import type { Metadata } from "next";
import { ArticleCard } from "@/components/article-card";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/motion";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { sortedArticles } from "@/data/articles";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Articles",
  description: "Notes on iOS development, SwiftUI, health tech and longevity by Himansu Naik, shared on Substack.",
  alternates: { canonical: "/articles" },
};

export default function ArticlesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${site.name}: iOS and health learnings`,
          url: `${site.url}/articles`,
          author: { "@type": "Person", name: site.name },
          blogPost: sortedArticles.map((a) => ({ "@type": "BlogPosting", headline: a.title, datePublished: a.date, description: a.summary, url: a.blocks?.length ? `${site.url}/articles/${a.slug}` : a.substackUrl })),
        }}
      />
      <PageHeader title="Articles" intro="What I learn about iOS development, health tech and longevity, written down as I go.">
        <a href={site.substack} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants())}>
          Subscribe on Substack<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </PageHeader>
      <div className="container py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sortedArticles.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.06}><ArticleCard article={a} /></Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
