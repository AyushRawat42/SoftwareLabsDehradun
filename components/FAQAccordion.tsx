type FAQAccordionProps = {
  faqs: ReadonlyArray<{ question: string; answer: string }>;
};

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
  return (
    <div className="divide-y divide-slate-200">
      {faqs.map(({ question, answer }) => (
        <details key={question} className="group py-4 first:pt-0 last:pb-0">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-[#0F2D54] marker:hidden [&::-webkit-details-marker]:hidden">
            {question}
            <span aria-hidden="true" className="text-xl text-[#10A5B5] transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">{answer}</p>
        </details>
      ))}
    </div>
  );
}
