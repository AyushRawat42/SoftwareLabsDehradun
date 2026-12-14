import Link from 'next/link';

const trustPoints = [
  {
    title: 'Code-Level Execution',
    description: 'Direct Next.js, WordPress, and JSON-LD schema implementation.',
  },
  {
    title: 'Flat Monthly Retainers',
    description: 'Zero percentage-of-ad-spend commissions.',
  },
  {
    title: 'Verified Attribution',
    description: 'Full GA4, GTM, Meta CAPI, and WhatsApp/call lead tracking.',
  },
] as const;

export default function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
          Engineering-Led SEO &amp; AEO Agency
        </p>
        <h1 id="hero-heading" className="mt-5 max-w-4xl text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
          Rank on Google. Get Cited by AI. Convert Every Click.
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-600 sm:text-xl">
          Most SEO agencies send spreadsheets your developer ignores. Software Lab works directly in the codebase, fixing crawl architecture, entity schema, and conversion tracking so your business dominates Google Search, ChatGPT, and Gemini.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Book a Free 15-Min SEO/AEO Audit
          </Link>
          <Link
            href="#work"
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            See Client Work
          </Link>
        </div>

        <ul className="mt-12 grid divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {trustPoints.map(({ title, description }) => (
            <li className="py-5 sm:px-5 sm:py-6 first:sm:pl-0 last:sm:pr-0" key={title}>
              <p className="font-semibold text-slate-900">{title}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
