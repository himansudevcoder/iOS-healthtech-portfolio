import type { ReactNode } from "react";

export function PageHeader({ title, intro, children }: { title: string; intro: string; children?: ReactNode }) {
  return (
    <div className="border-b border-border bg-muted/50">
      <div className="container py-14 md:py-20">
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
        {children && <div className="mt-6">{children}</div>}
      </div>
    </div>
  );
}
