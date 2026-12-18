import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBlocks } from "@/components/article-blocks";
import { JsonLd } from "@/components/json-ld";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { articles } from "@/data/articles";
import { site } from "@/data/site";
import { cn, formatDate } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.filter((a) => a.blocks?.length).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.summary,
    alternates: { canonical: `/articles/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.summary, publishedTime: a.date, authors: [site.name] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug && x.blocks?.length);
  if (!a || !a.blocks) notFound();

  return (
    <article className="container max-w-3xl py-14 md:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.summary,
          datePublished: a.date,
          mainEntityOfPage: `${site.url}/articles/${a.slug}`,
          author: { "@type": "Person", name: site.name, url: site.url },
        }}
      />
      <Link href="/articles" className="text-sm font-medium text-primary hover:underline">Back to articles</Link>
      <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{a.title}</h1>
      <p className="mt-4 text-xl leading-relaxed text-muted-foreground">{a.summary}</p>
      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <time dateTime={a.date}>{formatDate(a.date)}</time>
        {a.readingTime && <span>{a.readingTime}</span>}
        {a.tags.map((t) => <Badge key={t}>{t}</Badge>)}
      </div>
      <div className="mt-10"><ArticleBlocks blocks={a.blocks} /></div>
      <div className="mt-14 border-t border-border pt-8">
        <a href={a.substackUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants())}>
          Read or subscribe on Substack<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}
