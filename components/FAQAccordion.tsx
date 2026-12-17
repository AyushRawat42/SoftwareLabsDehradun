type FAQAccordionProps = {
  faqs: ReadonlyArray<{ question: string; answer: string }>;
  questionsAsHeadings?: boolean;
};

export default function FAQAccordion({ faqs, questionsAsHeadings = false }: FAQAccordionProps) {
  return (
    <div className="divide-y divide-slate-200">
      {faqs.map(({ question, answer }) => (
        <details key={question} className="group py-4 first:pt-0 last:pb-0">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-[#0F172A] transition-colors hover:text-[#2563EB] marker:hidden [&::-webkit-details-marker]:hidden">
            {questionsAsHeadings ? (
              <h3 className="font-display text-base font-semibold text-[#0F172A]">{question}</h3>
            ) : (
              question
            )}
            <span
              aria-hidden="true"
              className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-lg font-medium text-[#2563EB] transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-[#475569]">{answer}</p>
        </details>
      ))}
    </div>
  );
}
