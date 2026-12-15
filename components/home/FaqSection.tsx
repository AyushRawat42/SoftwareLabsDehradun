import { homepageFaqs } from '@/data/homepage';

export default function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">Frequently Asked Questions</p>
        <h2 id="faq-heading" className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Common Questions About Engineering-Led SEO &amp; AEO
        </h2>
        <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
          {homepageFaqs.map(({ question, answer }) => (
            <details className="group py-5" key={question}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-base font-semibold leading-relaxed text-slate-900 marker:hidden [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                <span>{question}</span>
                <span aria-hidden="true" className="select-none text-xl leading-6 text-blue-600 transition-transform duration-150 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-4xl pr-8 text-sm leading-relaxed text-slate-600">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
