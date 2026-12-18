import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import AiSummary from '@/components/AiSummary';
import AuditCtaBand from '@/components/ui/AuditCtaBand';
import InnerPageHero from '@/components/ui/InnerPageHero';
import SectionBadge from '@/components/ui/SectionBadge';
import FAQAccordion from '@/components/FAQAccordion';
import ProcessTimeline from '@/components/ProcessTimeline';
import RelatedServices from '@/components/RelatedServices';
import {
  BreadcrumbJsonLd,
  createFAQStructuredData,
  createServiceStructuredData,
  JsonLd,
} from '@/components/JsonLd';
import { homepageProcessSteps } from '@/lib/homepage-content';
import type { ServiceContent } from '@/lib/service-content';

export default function ServicePageTemplate({ service }: { service: ServiceContent }) {
  const faqs = createFAQStructuredData(service.faqs);

  return (
    <>
      <JsonLd
        data={createServiceStructuredData({
          name: service.name,
          description: service.description,
          path: service.path,
        })}
      />
      <JsonLd data={faqs} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.name, path: service.path },
        ]}
      />

      <main className="overflow-x-clip bg-white text-[#0F172A]">
        <InnerPageHero
          title={`${service.name} Company in India – Software Lab`}
          description={service.directAnswer ?? service.description}
          primaryCta={{ label: 'Free SEO Audit', href: '/#audit-form' }}
          secondaryCta={{ label: 'Get a Consultation', href: '/contact' }}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: service.name },
          ]}
        />

        {/* Quick Summary (SSR AEO Block) */}
        <div className="bg-white pt-10 sm:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AiSummary {...service.aiSummary} />
          </div>
        </div>

        {/* Overview & Audience */}
        <section aria-labelledby="what-is-heading" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div>
              <h2 id="what-is-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                What Is {service.name}?
              </h2>
              <SectionBadge className="mt-3">Overview</SectionBadge>
              <p className="mt-4 max-w-4xl text-base leading-7 text-[#475569]">{service.definition}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <h2 id="who-needs-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Who Needs This Service?
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {service.audience.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 text-[#0F172A]"
                  >
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Problems & Solutions */}
        <section aria-labelledby="problems-heading" className="border-y border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            <div>
              <h2 id="problems-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Problems We Solve
              </h2>
              <SectionBadge className="mt-3">Challenges Solved</SectionBadge>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {service.problems.map(({ problem, solution }) => (
                  <article
                    key={problem}
                    className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-300"
                  >
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">{problem}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#475569]">{solution}</p>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h2 id="solutions-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Our {service.name} Solutions
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {service.solutions.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl border border-slate-200 bg-white p-4 text-sm font-semibold leading-6 text-[#0F172A]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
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
            <h2 id="features-heading" className="font-display text-2xl font-bold text-white sm:text-3xl">
              Features and Functionalities
            </h2>
            <SectionBadge variant="dark" className="mt-3">Capabilities</SectionBadge>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {service.features.map((feature) => (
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

        {/* Process & Stack */}
        <section aria-labelledby="process-heading" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            <div>
              <h2 id="process-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                How Our Process Works
              </h2>
              <SectionBadge className="mb-6 mt-3">Workflow</SectionBadge>
              <ProcessTimeline steps={homepageProcessSteps} />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <h2 id="technology-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Technologies and Tools
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-[#475569]">
                These technologies and platforms are present in Software Lab’s current implementation or service materials. Final choices are confirmed against project requirements.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {service.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 id="why-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Why Choose Software Lab?
              </h2>
              <p className="mt-4 max-w-4xl text-base leading-7 text-[#475569]">{service.whyChoose}</p>
              {service.editorialLink ? (
                <p className="mt-4 max-w-4xl text-sm leading-7 text-[#475569]">
                  <Link
                    href={service.editorialLink.href}
                    className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]"
                  >
                    {service.editorialLink.label}
                  </Link>
                </p>
              ) : null}
            </div>
          </div>
        </section>

        {/* Projects & Cost */}
        <section aria-labelledby="projects-heading" className="border-y border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 id="projects-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                    Relevant Projects and Case Studies
                  </h2>
                  <SectionBadge className="mt-3">Selected Work</SectionBadge>
                </div>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  <span>Browse all work</span>
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {service.projects.map((project) => (
                  <article
                    key={project.href}
                    className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-300"
                  >
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      <Link href={project.href} className="hover:text-[#2563EB]">
                        {project.name}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#475569]">{project.detail}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6 sm:p-8">
              <h2 id="cost-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Cost and Project Timeline
              </h2>
              <p className="mt-3 max-w-4xl text-sm leading-7 text-[#475569] sm:text-base">{service.costTimeline}</p>
            </div>
          </div>
        </section>

        {/* FAQs & Related */}
        <section aria-labelledby="faq-heading" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <h2 id="faq-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Frequently Asked Questions About {service.name}
              </h2>
              <SectionBadge className="mb-6 mt-3">Questions &amp; Answers</SectionBadge>
              <FAQAccordion faqs={service.faqs} />
            </div>

            <div>
              <h2 id="related-heading" className="mb-5 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Related Services and Solutions
              </h2>
              <RelatedServices links={service.related} />
            </div>
          </div>
        </section>

        <AuditCtaBand
          title={`Discuss your ${service.name.toLowerCase()} requirements`}
          description="Request a free 3-minute AI Visibility & Local SEO audit or share your goals with Software Lab."
          primaryLabel="Free SEO Audit"
          primaryHref="/#audit-form"
          secondaryLabel="Get a Consultation"
          secondaryHref="/contact"
        />
      </main>
    </>
  );
}
