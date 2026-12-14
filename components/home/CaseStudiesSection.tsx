import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '@/data/homepage';

export default function CaseStudiesSection() {
  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-24 border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">Proven Execution</p>
        <h2 id="work-heading" className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Built, Ranked, and Tracked End-to-End
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
          Real production systems combining Next.js performance, structured technical SEO, and full-funnel conversion attribution.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CASE_STUDIES.map((study) => (
            <article className="flex h-full flex-col rounded-lg border border-slate-200 bg-white p-5 sm:p-6" key={study.name}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="text-lg font-bold tracking-tight text-slate-900">{study.name}</h3>
                {study.href ? (
                  <a
                    href={study.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 underline decoration-blue-200 underline-offset-4 transition-colors duration-150 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    {study.domain} <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                ) : (
                  <span className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700">{study.domain}</span>
                )}
              </div>
              <ul aria-label={`${study.name} services`} className="mt-5 flex flex-wrap gap-2">
                {study.tags.map((tag) => (
                  <li className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700" key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-slate-600">{study.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
