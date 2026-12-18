import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}: an iOS developer in ${site.location} building health, wellness and longevity apps with SwiftUI.`,
  alternates: { canonical: "/about" },
};

// Question-and-answer format helps answer engines (AEO) and AI assistants (GEO) quote you correctly.
const faqs = [
  {
    q: "Who is Himansu Naik?",
    a: `${site.name} is an iOS developer based in ${site.location}. He builds health, wellness and longevity apps and works at ${site.employer}.`,
  },
  {
    q: "What technologies does he use?",
    a: "He builds with Swift, SwiftUI and SwiftData, and designs for accessibility and privacy from the start.",
  },
  {
    q: "What kind of apps does he build?",
    a: "Simple apps for daily health habits, such as water tracking, medicine reminders, walking and a visionOS vitals dashboard.",
  },
  {
    q: "Where can I read his learnings?",
    a: "He shares iOS and health-tech lessons as articles on Substack and on the Articles page of this site.",
  },
  {
    q: "How can I contact him?",
    a: `Email ${site.email} or message him on LinkedIn.`,
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <PageHeader
        title="Hi, I am Himansu. I build health apps for iPhone."
        intro="I am a beginner iOS developer who loves health, wellness and longevity, and I learn in public."
      />

      <div className="container grid gap-12 py-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="max-w-2xl space-y-5 text-lg leading-8 text-muted-foreground">
          <p>
            I am a healthtech focused iOS developer, based in {site.location}.
          </p>
          <p>
            I collaborate with HealthTech founders and product teams to build
            thoughtful iOS apps across health, wellness and longevity using
            Swift and SwiftUI.
          </p>
          <p>
            I share what I learn, including the mistakes, so other new iOS
            developers can move faster.
          </p>
        </div>

        <aside
          aria-label="Principles"
          className="rounded-2xl border border-border p-6"
        >
          <h2 className="text-xl font-semibold tracking-tight">How I build</h2>
          <ul className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <li>
              <strong className="text-foreground">Private by default.</strong>{" "}
              Health data stays on your device unless you choose otherwise.
            </li>
            <li>
              <strong className="text-foreground">Accessible.</strong> Dynamic
              Type, VoiceOver and good contrast are part of the first version.
            </li>
            <li>
              <strong className="text-foreground">Simple.</strong> One clear job
              per app, done well.
            </li>
          </ul>
        </aside>
      </div>

      <section
        aria-labelledby="faq"
        className="border-t border-border bg-muted/50"
      >
        <div className="container max-w-3xl py-16">
          <h2 id="faq" className="text-3xl font-semibold tracking-tight">
            Frequently asked questions
          </h2>
          <dl className="mt-8 divide-y divide-border">
            {faqs.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="font-semibold">{f.q}</dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">
                  {f.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
