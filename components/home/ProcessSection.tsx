import { processSteps } from '@/data/homepage';

export default function ProcessSection() {
  return (
    <section aria-labelledby="process-heading" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">How It Works</p>
        <h2 id="process-heading" className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Start With a Technical Diagnosis, Not a Sales Pitch
        </h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
          {processSteps.map((step) => (
            <li className="border-t border-slate-200 pt-5" key={step.number}>
              <p className="font-mono text-2xl font-semibold text-blue-600">{step.number}</p>
              <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
