import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Privacy Policy", description: `How ${site.name}'s website handles your information.`, alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" intro="This policy explains what information this website collects and how it is used.">
      <section>
        <h2>Information I collect</h2>
        <p>This website does not require an account. If you email me or use the contact form, I receive the details you choose to send, such as your name, email address and message. The contact form opens your own email app, so nothing is stored on this site&apos;s servers.</p>
      </section>
      <section>
        <h2>Cookies and analytics</h2>
        <p>This site does not set tracking or advertising cookies. If analytics are added later, this policy will be updated to name the tool and what it measures.</p>
      </section>
      <section>
        <h2>How I use your information</h2>
        <p>I use your message only to reply to you. I do not sell or rent your personal information.</p>
      </section>
      <section>
        <h2>Third-party links and embeds</h2>
        <p>Pages may link to or embed services such as Substack, Loom, LinkedIn, GitHub and the App Store. These services have their own privacy policies and may collect data when you use them.</p>
      </section>
      <section>
        <h2>My apps</h2>
        <p>Each app has its own privacy policy that explains what data it uses. Apps are designed to keep health data on your device unless the app clearly says otherwise.</p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>You can ask me to access, correct or delete the personal information I hold about you, in line with applicable law, including India&apos;s Digital Personal Data Protection Act, 2023.</p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>Questions about this policy: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </section>
    </LegalPage>
  );
}
