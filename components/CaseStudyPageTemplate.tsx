import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import FAQAccordion from '@/components/FAQAccordion';
import { BreadcrumbJsonLd, createFAQStructuredData, JsonLd } from '@/components/JsonLd';
import { SITE_NAME, SITE_URL } from '@/lib/seo-config';
import type { CaseStudy } from '@/lib/case-studies';

export default function CaseStudyPageTemplate({ project }: { project: CaseStudy }) {
  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: project.title,
    description: project.description,
    image: `${SITE_URL}${project.image}`,
    about: project.sector,
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/case-studies/${project.slug}`,
  };

  return (
    <>
      <JsonLd data={projectSchema} />
      <JsonLd data={createFAQStructuredData(project.faqs)} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
          { name: project.title, path: `/case-studies/${project.slug}` },
        ]}
      />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Link href="/work" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2D54] hover:text-[#0d8592]">
          <ArrowLeft aria-hidden="true" className="size-4" /> All work
        </Link>
        <article className="mt-7">
          <header className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0d8592]">{project.sector}</p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F2D54] sm:text-5xl">{project.title}</h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">{project.description}</p>
            <p className="mt-4 text-sm text-slate-500">Client: {project.client}</p>
            {project.client.startsWith('Client name not') ? <>{/* TODO: Replace with verified project/company data */}</> : null}
          </header>

          <div className="relative mt-8 aspect-[16/8] overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            <Image src={project.image} alt={project.imageAlt} fill priority sizes="(max-width: 1280px) 100vw, 1280px" className="object-contain p-3" />
          </div>

          {project.externalUrl ? (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0F2D54] hover:text-[#0d8592]"
            >
              Visit the live website <ExternalLink aria-hidden="true" className="size-4" />
            </a>
          ) : null}

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
            <div className="space-y-8">
              <section>
                <h2 className="font-display text-2xl font-bold text-[#0F2D54]">Project context</h2>
                <p className="mt-3 leading-7 text-slate-600">{project.challenge}</p>
              </section>
              <section>
                <h2 className="font-display text-2xl font-bold text-[#0F2D54]">Approach</h2>
                <ul className="mt-3 space-y-3">
                  {project.approach.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
                      <span aria-hidden="true" className="font-bold text-[#10A5B5]">•</span>{item}
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h2 className="font-display text-2xl font-bold text-[#0F2D54]">Deliverables</h2>
                <ul className="mt-3 space-y-2">
                  {project.deliverables.map((item) => (
                    <li key={item} className="text-sm leading-6 text-slate-600">• {item}</li>
                  ))}
                </ul>
              </section>
            </div>
            <aside className="h-fit rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="font-display text-xl font-bold text-[#0F2D54]">Published outcomes and references</h2>
              <ul className="mt-4 space-y-3">
                {project.outcomes.map((item) => (
                  <li key={item} className="text-sm leading-6 text-slate-600">{item}</li>
                ))}
              </ul>
              <h3 className="mt-6 font-display font-bold text-[#0F2D54]">Technology details</h3>
              <ul className="mt-2 space-y-2">
                {project.technology.map((item) => (
                  <li key={item} className="text-sm leading-6 text-slate-600">{item}</li>
                ))}
              </ul>
            </aside>
          </div>
          <section aria-labelledby="case-study-faq-heading" className="mt-12 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 id="case-study-faq-heading" className="mb-5 font-display text-2xl font-bold text-[#0F2D54]">
              Questions about this project
            </h2>
            <FAQAccordion faqs={project.faqs} />
          </section>
        </article>
      </main>
    </>
  );
}
