import FoldList from "@/components/shared/FoldList";

interface FaqListProps {
  title: string;
  items: { question: string; answer: string }[];
}

export default function FaqList({ title, items }: FaqListProps) {
  return (
    <section className="veil py-[var(--section)]">
      <div className="wrap grid gap-10 md:grid-cols-12 md:gap-8">
        <h2 className="headline md:col-span-5">{title}</h2>
        <div className="md:col-span-7">
          <FoldList items={items.map(({ question, answer }) => ({ title: question, body: <p>{answer}</p> }))} />
        </div>
      </div>
    </section>
  );
}
