interface FaqListProps {
  title: string;
  items: { question: string; answer: string }[];
}

/** <details> nativo: accesible sin JS y con la respuesta siempre presente en el HTML. */
export default function FaqList({ title, items }: FaqListProps) {
  return (
    <section className="px-[4vw] py-20 md:py-28" style={{ backgroundColor: "#1a1714" }}>
      <div className="mx-auto max-w-[860px]">
        <h2 className="text-2xl font-light tracking-[0.06em] text-white md:text-4xl">{title}</h2>
        <div className="mt-10 border-t border-white/12">
          {items.map(({ question, answer }) => (
            <details key={question} className="group border-b border-white/12">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-normal tracking-wide text-white/90 md:text-lg">{question}</h3>
                <span aria-hidden="true" className="text-xl text-[#c9b99a] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-[68ch] pb-6 text-base leading-relaxed text-white/70">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
