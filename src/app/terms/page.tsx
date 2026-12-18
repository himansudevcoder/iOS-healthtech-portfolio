import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Terms & Conditions", description: `Terms for using ${site.name}'s website.`, alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" intro="By using this website, you agree to these terms.">
      <section>
        <h2>Use of this website</h2>
        <p>You may browse and share this site for personal and non-commercial purposes. Please do not misuse it, attempt to break it, or copy it in a way that suggests it is yours.</p>
      </section>
      <section>
        <h2>Not medical advice</h2>
        <p>Content on this site, including articles and app descriptions, is for general information only. It is not medical advice, diagnosis or treatment. Always speak to a qualified healthcare professional about your health, and never ignore professional advice because of something you read here.</p>
      </section>
      <section>
        <h2>Intellectual property</h2>
        <p>Unless stated otherwise, the text, design and code samples on this site are owned by {site.name}. App names, logos and third-party marks belong to their respective owners.</p>
      </section>
      <section>
        <h2>External links</h2>
        <p>I am not responsible for the content or practices of third-party websites linked from this site.</p>
      </section>
      <section>
        <h2>No warranty</h2>
        <p>This site is provided &quot;as is&quot;. I try to keep it accurate and available, but I do not guarantee that it is error-free or always online. To the extent permitted by law, I am not liable for losses arising from its use.</p>
      </section>
      <section>
        <h2>Changes and governing law</h2>
        <p>I may update these terms from time to time. They are governed by the laws of India.</p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>Questions: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </section>
    </LegalPage>
  );
}
