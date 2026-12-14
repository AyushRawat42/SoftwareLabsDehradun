import { Check, X } from 'lucide-react';
import { comparisonRows } from '@/data/homepage';

export default function ComparisonSection() {
  return (
    <section aria-labelledby="comparison-heading" className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">The Software Lab Difference</p>
        <h2 id="comparison-heading" className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Why Traditional SEO Fails in 2026
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Search is no longer just ten blue links. Buyers now ask ChatGPT, Perplexity, and Google AI Overviews before they ever click a website. Bloated templates, broken heading hierarchies, and missing schema make your brand invisible to both search crawlers and LLMs.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-lg border border-slate-200 bg-white">
            <header className="border-b border-slate-200 px-5 py-4 sm:px-6">
              <h3 className="text-lg font-semibold text-slate-600">Traditional Marketing Agencies</h3>
            </header>
            <ul className="divide-y divide-slate-200 px-5 sm:px-6">
              {comparisonRows.map(({ traditional }) => (
                <li className="flex gap-3 py-4 text-sm leading-relaxed text-slate-600 sm:text-base" key={traditional}>
                  <X aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-slate-500" />
                  <span>{traditional}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="overflow-hidden rounded-lg border border-slate-200 border-t-4 border-t-blue-600 bg-white">
            <header className="border-b border-slate-200 px-5 py-4 sm:px-6">
              <h3 className="text-lg font-semibold text-slate-900">Software Lab (Engineering-Led)</h3>
            </header>
            <ul className="divide-y divide-slate-200 px-5 sm:px-6">
              {comparisonRows.map(({ softwareLab }) => (
                <li className="flex gap-3 py-4 text-sm leading-relaxed text-slate-700 sm:text-base" key={softwareLab}>
                  <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-blue-600" />
                  <span>{softwareLab}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
