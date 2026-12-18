import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import AiSummary from '@/components/AiSummary';
import AuditCtaBand from '@/components/ui/AuditCtaBand';
import InnerPageHero from '@/components/ui/InnerPageHero';
import SectionBadge from '@/components/ui/SectionBadge';
import FAQAccordion from '@/components/FAQAccordion';
import { BreadcrumbJsonLd, createFAQStructuredData, JsonLd, ORGANIZATION_ID } from '@/components/JsonLd';
import { SITE_URL } from '@/lib/seo-config';
import type { CaseStudy } from '@/lib/case-studies';

export default function CaseStudyPageTemplate({ project }: { project: CaseStudy }) {
  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: project.title,
    description: project.description,
    image: `${SITE_URL}${project.image}`,
    url: `${SITE_URL}/case-studies/${project.slug}`,
    about: project.sector,
    author: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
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

      <main className="overflow-x-clip bg-white text-[#0F172A]">
        <InnerPageHero
          title={project.title}
          description={project.directAnswer ?? project.description}
          primaryCta={{ label: 'Free SEO Audit', href: '/#audit-form' }}
          secondaryCta={{ label: 'All Deployed Work', href: '/work' }}
          meta={
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-300">
              <span className="rounded-full border border-[#38BDF8]/30 bg-white/10 px-3 py-1 text-[#38BDF8]">
                {project.sector}
              </span>
              <span>Client: {project.client}</span>
              {project.externalUrl ? (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#38BDF8] hover:underline"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink aria-hidden="true" className="size-3.5" />
                </a>
              ) : null}
            </div>
          }
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Work', href: '/work' },
            { label: project.title },
          ]}
        />

        {/* Quick Summary (SSR AEO Block) */}
        <div className="bg-white pt-10 sm:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AiSummary
              title={`${project.client} — Case Study Summary`}
              summary={`${project.description} ${project.challenge}`}
              bullets={[
                ...project.outcomes.slice(0, 3),
                `Technology Stack: ${project.technology.join(', ')}.`,
              ]}
            />
          </div>
        </div>

        {/* Visual Showcase */}
        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] hover:text-[#2563EB]"
              >
                <ArrowLeft aria-hidden="true" className="size-4" /> All case studies
              </Link>
              {project.externalUrl ? (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                >
                  <span>Open Live Site</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              ) : null}
            </div>

            <div className="relative aspect-[16/8] overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-contain p-4"
              />
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-8">
                <section>
                  <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                    Project Context
                  </h2>
                  <SectionBadge className="mt-3">Context</SectionBadge>
                  <p className="mt-3 leading-7 text-[#475569]">{project.challenge}</p>
                </section>

                <section>
                  <h2 className="font-display text-2xl font-bold text-[#0F172A]">Approach</h2>
                  <ul className="mt-4 space-y-3">
                    {project.approach.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#475569]">
                        <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h2 className="font-display text-2xl font-bold text-[#0F172A]">Deliverables</h2>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.deliverables.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-1.5 text-sm font-medium text-[#0F172A]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <aside className="h-fit rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-[#0F172A]">
                  Published Outcomes and References
                </h2>
                <ul className="mt-4 space-y-3">
                  {project.outcomes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-blue-200 bg-white p-3.5 text-sm leading-6 text-[#0F172A]"
                    >
                      <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-6 font-display text-lg font-bold text-[#0F172A]">
                  Technology Details
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.technology.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section aria-labelledby="case-study-faq-heading" className="border-t border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 id="case-study-faq-heading" className="font-display text-2xl font-bold text-[#0F172A]">
                Questions About This Project
              </h2>
              <SectionBadge className="mb-5 mt-3">Questions &amp; Answers</SectionBadge>
              <FAQAccordion faqs={project.faqs} />
            </div>
          </div>
        </section>

        <AuditCtaBand
          title="Want results like this for your institution or clinic?"
          description="Request a free 3-minute AI Visibility & Local SEO video audit tailored to your website and competitors."
          primaryLabel="Free SEO Audit"
          primaryHref="/#audit-form"
          secondaryLabel="Explore All Capabilities"
          secondaryHref="/services"
        />
      </main>
    </>
  );
}
