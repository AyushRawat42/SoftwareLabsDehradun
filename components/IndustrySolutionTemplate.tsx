import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import AiSummary from '@/components/AiSummary';
import AuditCtaBand from '@/components/ui/AuditCtaBand';
import InnerPageHero from '@/components/ui/InnerPageHero';
import SectionBadge from '@/components/ui/SectionBadge';
import FAQAccordion from '@/components/FAQAccordion';
import {
  BreadcrumbJsonLd,
  createFAQStructuredData,
  createServiceStructuredData,
  JsonLd,
} from '@/components/JsonLd';
import type { IndustrySolutionContent } from '@/lib/industry-solution-content';

export default function IndustrySolutionTemplate({ content }: { content: IndustrySolutionContent }) {
  const faqSchema = createFAQStructuredData(content.faqs);
  const serviceSchema = createServiceStructuredData({
    name: content.title,
    description: content.description,
    path: content.path,
    serviceType: content.sector,
  });

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Capabilities', path: '/services' },
          { name: content.sector, path: content.path },
        ]}
      />

      <main className="overflow-x-clip bg-white text-[#0F172A]">
        <InnerPageHero
          title={content.title}
          description={content.description}
          primaryCta={{ label: 'Free SEO Audit', href: '/#audit-form' }}
          secondaryCta={{ label: 'Request Consultation', href: '/contact' }}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Capabilities', href: '/services' },
            { label: content.sector },
          ]}
        />

        {/* Quick Summary (SSR AEO Block) */}
        <div className="bg-white pt-10 sm:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AiSummary {...content.aiSummary} />
          </div>
        </div>

        {/* Overview & Challenges */}
        <section aria-labelledby="what-is-heading" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div>
              <SectionBadge>{content.sector}</SectionBadge>
              <h2 id="what-is-heading" className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                What Is {content.sector} Development?
              </h2>
              <p className="mt-4 max-w-4xl text-base leading-7 text-[#475569]">{content.description}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <h2 id="challenges-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Challenges Faced by {content.target}
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {content.challenges.map((challenge) => (
                  <li
                    key={challenge}
                    className="rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 text-[#475569]"
                  >
                    {challenge}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Technology Approach & Solutions */}
        <section aria-labelledby="technology-heading" className="border-y border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            <div>
              <SectionBadge>Approach</SectionBadge>
              <h2 id="technology-heading" className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                How Technology Can Solve These Problems
              </h2>
              <ul className="mt-6 grid gap-4 md:grid-cols-2">
                {content.technologyApproach.map((item, index) => (
                  <li
                    key={item}
                    className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-300"
                  >
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-50 font-mono text-sm font-bold text-[#2563EB]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm leading-6 text-[#475569]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 id="solutions-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Software Solutions for {content.target}
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {content.solutions.map(({ label, description, href }) => (
                  <article
                    key={label}
                    className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-300"
                  >
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      {href ? (
                        <Link href={href} className="hover:text-[#2563EB]">
                          {label}
                        </Link>
                      ) : (
                        label
                      )}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#475569]">{description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Dark Navy Features Band */}
        <section aria-labelledby="features-heading" className="relative overflow-hidden bg-[#0B1B34] py-14 text-white sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(30,58,138,0.35),transparent_65%)]"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionBadge variant="dark">Capabilities</SectionBadge>
            <h2 id="features-heading" className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
              Features and Functionalities
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {content.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-200 backdrop-blur-xs"
                >
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#38BDF8]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Implementation & Beneficiaries */}
        <section aria-labelledby="implementation-heading" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            <div>
              <SectionBadge>Delivery</SectionBadge>
              <h2 id="implementation-heading" className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                How {content.sector} Is Implemented
              </h2>
              <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {content.implementation.map(({ title, description }, index) => (
                  <li
                    key={title}
                    className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-blue-300"
                  >
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                      Step {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#0F172A]">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#475569]">{description}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6 sm:p-8">
              <h2 id="benefits-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Who Can Benefit?
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {content.beneficiaries.map((beneficiary) => (
                  <li
                    key={beneficiary}
                    className="rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-semibold text-[#0F172A]"
                  >
                    {beneficiary}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Projects, Why & FAQs */}
        <section aria-labelledby="projects-heading" className="border-t border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            <div>
              <SectionBadge>Case Studies</SectionBadge>
              <h2 id="projects-heading" className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Relevant Projects and Case Studies
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {content.projects.map(({ name, detail, href }) => (
                  <article
                    key={name}
                    className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-300"
                  >
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      {href ? (
                        <Link href={href} className="hover:text-[#2563EB]">
                          {name}
                        </Link>
                      ) : (
                        name
                      )}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#475569]">{detail}</p>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h2 id="why-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Why Choose Software Lab?
              </h2>
              <p className="mt-4 max-w-4xl text-base leading-7 text-[#475569]">{content.whyChoose}</p>
              {content.editorialLink ? (
                <p className="mt-4 max-w-4xl text-sm leading-7 text-[#475569]">
                  <Link
                    href={content.editorialLink.href}
                    className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]"
                  >
                    {content.editorialLink.label}
                  </Link>
                </p>
              ) : null}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <SectionBadge>Questions &amp; Answers</SectionBadge>
              <h2 id="faq-heading" className="mb-6 mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                {content.sector} FAQs
              </h2>
              <FAQAccordion faqs={content.faqs} />
            </div>
          </div>
        </section>

        <AuditCtaBand
          title={content.ctaTitle}
          description="Request a free 3-minute AI Visibility & Local SEO audit or discuss your organization's requirements with Software Lab."
          primaryLabel="Free SEO Audit"
          primaryHref="/#audit-form"
          secondaryLabel="Request Consultation"
          secondaryHref="/contact"
        />
      </main>
    </>
  );
}
