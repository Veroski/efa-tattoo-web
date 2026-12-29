import type { ReactNode } from "react";

interface FoldListProps {
  items: { title: string; body: ReactNode }[];
  heading?: "h2" | "h3";
}

/** Texto largo plegado con <details> nativo: funciona sin JS y el contenido está siempre en el HTML. */
export default function FoldList({ items, heading: Heading = "h3" }: FoldListProps) {
  return (
    <div>
      {items.map(({ title, body }) => (
        <details key={title} className="group border-b border-hair first:border-t">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <Heading className="title">{title}</Heading>
            <svg
              viewBox="0 0 20 20"
              aria-hidden="true"
              className="mt-1 size-4 shrink-0 transition-transform duration-200 ease-out group-open:rotate-45"
            >
              <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </summary>
          <div className="copy max-w-[62ch] space-y-4 pb-7">{body}</div>
        </details>
      ))}
    </div>
  );
}
