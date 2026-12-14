import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { homepageServices } from '@/data/homepage';

export default function ServicesSection() {
  const [coreService, ...supportingServices] = homepageServices;

  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">Services</p>
        <h2 id="services-heading" className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Start With Search Authority. Scale With Full-Funnel Execution.
        </h2>

        <article id={coreService.id} className="mt-10 scroll-mt-28 rounded-lg border border-slate-200 border-l-4 border-l-blue-600 bg-white p-5 sm:p-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">{coreService.label}</p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">{coreService.title}</h3>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">{coreService.hook}</p>
          <ul className="mt-7 grid gap-6 md:grid-cols-3">
            {coreService.bullets.map(({ title, description }) => (
              <li key={title}>
                <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              </li>
            ))}
          </ul>
          <Link
            href={coreService.href}
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition-colors duration-150 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {coreService.ctaLabel} <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </article>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {supportingServices.map((service) => (
            <article id={service.id} className="scroll-mt-28 rounded-lg border border-slate-200 p-5 sm:p-7" key={service.id}>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">{service.label}</p>
              <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.hook}</p>
              <ul className="mt-6 space-y-4">
                {service.bullets.map(({ title, description }) => (
                  <li key={title}>
                    <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{description}</p>
                  </li>
                ))}
              </ul>
              <Link
                href={service.href}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition-colors duration-150 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                {service.ctaLabel} <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
