import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name}, an iOS developer in ${site.location}, about health apps, collaborations or feedback.`,
  alternates: { canonical: "/contact" },
};

const link = "flex items-center gap-3 rounded-xl border border-border p-4 transition-colors hover:border-primary hover:text-primary";

export default function ContactPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", url: `${site.url}/contact`, mainEntity: { "@id": `${site.url}/#person` } }} />
      <PageHeader title="Let's talk" intro="Have an idea, feedback or a project in health tech? Send me a message." />
      <div className="container grid gap-12 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Contact details</h2>
          <ul className="mt-6 space-y-3">
            <li><a href={`mailto:${site.email}`} className={link}><Mail className="h-5 w-5" aria-hidden="true" />{site.email}</a></li>
            <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={link}><LinkedInIcon className="h-5 w-5" />LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><a href={site.github} target="_blank" rel="noopener noreferrer" className={link}><GitHubIcon className="h-5 w-5" />GitHub<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li className="flex items-center gap-3 rounded-xl border border-border p-4"><MapPin className="h-5 w-5" aria-hidden="true" />{site.location}</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Send a message</h2>
          <div className="mt-6"><ContactForm /></div>
        </div>
      </div>
    </>
  );
}
