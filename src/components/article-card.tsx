import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Article } from "@/data/articles";
import { formatDate } from "@/lib/utils";

export function ArticleCard({ article }: { article: Article }) {
  const internal = !!article.blocks?.length;
  const href = internal ? `/articles/${article.slug}` : article.substackUrl;
  const linkProps = internal ? {} : { target: "_blank", rel: "noopener noreferrer" };

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/50">
      {article.cover && (
        <div className="relative aspect-[16/9] bg-muted">
          <Image src={article.cover} alt="" fill sizes="(min-width: 1024px) 380px, 90vw" className="object-cover" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          {article.readingTime && <span>{article.readingTime}</span>}
        </div>
        <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight">
          {/* Stretched link: the whole card is clickable, but only one link is announced */}
          <Link href={href} {...linkProps} className="after:absolute after:inset-0 after:content-[''] group-hover:text-primary">
            {article.title}
            {!internal && <span className="sr-only"> (opens Substack in a new tab)</span>}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{article.summary}</p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-5" aria-label="Topics">
          {article.tags.map((t) => (
            <li key={t}><Badge>{t}</Badge></li>
          ))}
        </ul>
      </div>
    </article>
  );
}
