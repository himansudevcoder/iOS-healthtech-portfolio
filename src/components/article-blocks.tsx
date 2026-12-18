import Image from "next/image";
import { AlertTriangle, CheckCircle2, Info, XCircle, type LucideIcon } from "lucide-react";
import type { Block } from "@/data/articles";
import { cn } from "@/lib/utils";

const TOKEN = /(\*\*[^*]+\*\*|==[^=]+==|`[^`]+`|\{\{(?:blue|green|amber|red):[^}]+\}\})/g;
const colour = { blue: "font-medium text-primary", green: "font-medium text-emerald-700", amber: "font-medium text-amber-700", red: "font-medium text-red-700" } as const;

export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, i) => {
        if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.startsWith("==")) return <mark key={i} className="rounded bg-primary/15 px-1 text-foreground">{part.slice(2, -2)}</mark>;
        if (part.startsWith("`")) return <code key={i} className="rounded bg-muted px-1.5 py-0.5 text-[0.9em]">{part.slice(1, -1)}</code>;
        const m = part.match(/^\{\{(blue|green|amber|red):(.+)\}\}$/);
        if (m) return <span key={i} className={colour[m[1] as keyof typeof colour]}>{m[2]}</span>;
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

const tones: Record<string, { box: string; Icon: LucideIcon }> = {
  blue: { box: "border-primary bg-primary/5", Icon: Info },
  green: { box: "border-emerald-600 bg-emerald-50", Icon: CheckCircle2 },
  amber: { box: "border-amber-500 bg-amber-50", Icon: AlertTriangle },
  red: { box: "border-red-600 bg-red-50", Icon: XCircle },
};

export function ArticleBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6 text-lg leading-8">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "heading":
            return <h2 key={i} className="pt-4 text-2xl font-semibold tracking-tight">{b.text}</h2>;
          case "paragraph":
            return <p key={i}><RichText text={b.text} /></p>;
          case "list":
            return (
              <ul key={i} className="list-disc space-y-2 pl-6 marker:text-primary">
                {b.items.map((li, j) => <li key={j}><RichText text={li} /></li>)}
              </ul>
            );
          case "image":
            return (
              <figure key={i}>
                <Image src={b.src} alt={b.alt} width={1400} height={875} sizes="(min-width: 768px) 768px, 100vw" className="h-auto w-full rounded-2xl border border-border" />
                {b.caption && <figcaption className="mt-2 text-center text-sm text-muted-foreground">{b.caption}</figcaption>}
              </figure>
            );
          case "loom":
            return (
              <div key={i} className="aspect-video overflow-hidden rounded-2xl border border-border">
                <iframe src={`https://www.loom.com/embed/${b.id}`} title={b.title} loading="lazy" allowFullScreen className="h-full w-full" />
              </div>
            );
          case "callout": {
            const { box, Icon } = tones[b.tone];
            return (
              <div key={i} role="note" className={cn("flex gap-3 rounded-xl border-l-4 p-5 text-base leading-7", box)}>
                <Icon className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                <div>
                  {b.title && <p className="font-semibold">{b.title}</p>}
                  <p><RichText text={b.text} /></p>
                </div>
              </div>
            );
          }
        }
      })}
    </div>
  );
}
