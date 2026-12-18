import type { ReactNode } from "react";
import { PageHeader } from "@/components/page-header";

export const lastUpdated = "16 December 2026";

export function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <PageHeader title={title} intro={intro} />
      <div className="container max-w-3xl space-y-8 py-14 leading-8 text-muted-foreground [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_a]:text-primary [&_a]:underline">
        <p className="text-sm">Last updated: {lastUpdated}</p>
        {children}
      </div>
    </>
  );
}
