interface FaqListProps {
  title: string;
  items: { question: string; answer: string }[];
}

/** <details> nativo: accesible sin JS y con la respuesta siempre presente en el HTML. */
export default function FaqList({ title, items }: FaqListProps) {
  return (
    <section className="on-fog py-[var(--section)]">
      <div className="wrap grid gap-10 md:grid-cols-12 md:gap-8">
        <h2 className="headline md:col-span-5">{title}</h2>
        <div className="md:col-span-7">
          {items.map(({ question, answer }) => (
            <details key={question} className="group border-b border-ink/25 first:border-t">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="title">{question}</h3>
                <svg
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                  className="mt-1.5 size-5 shrink-0 transition-transform duration-200 ease-out group-open:rotate-45 md:mt-2"
                >
                  <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </summary>
              <p className="copy pb-7 pr-10">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
