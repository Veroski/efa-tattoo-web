import Header from "@/components/layout/Header";
import FooterStrip from "@/components/shared/FooterStrip";
import PageHeader from "@/components/shared/PageHeader";

interface LegalDocumentProps {
  title: string;
  subtitle: string;
  updated: string;
  sections: { title: string; content: string }[];
}

export default function LegalDocument({ title, subtitle, updated, sections }: LegalDocumentProps) {
  return (
    <main>
      <Header />
      <PageHeader title={title} subtitle={subtitle} compact />
      <div className="on-paper wrap py-16 md:py-24">
        <p>{updated}</p>
        {sections.map((section) => (
          <section key={section.title} className="mt-14 grid gap-4 md:mt-20 md:grid-cols-12 md:gap-8">
            <h2 className="title md:col-span-5">{section.title}</h2>
            <div className="space-y-2 break-words md:col-span-7">
              {section.content
                .split("\n")
                .filter((line) => line.trim())
                .map((line, i) => (
                  <p key={i} className="copy">
                    {line}
                  </p>
                ))}
            </div>
          </section>
        ))}
      </div>
      <FooterStrip />
    </main>
  );
}
