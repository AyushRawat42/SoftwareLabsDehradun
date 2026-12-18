import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Cloud, GraduationCap, LayoutDashboard } from 'lucide-react';
import AiSummary from '@/components/AiSummary';
import AuditCtaBand from '@/components/ui/AuditCtaBand';
import InnerPageHero from '@/components/ui/InnerPageHero';
import SectionBadge from '@/components/ui/SectionBadge';
import FAQAccordion from '@/components/FAQAccordion';
import ProcessTimeline from '@/components/ProcessTimeline';
import { BreadcrumbJsonLd, createFAQStructuredData, createServiceStructuredData, JsonLd } from '@/components/JsonLd';
import { homepageFaqs, homepageProcessSteps } from '@/lib/homepage-content';
import { createMetadata } from '@/lib/seo-config';

export const metadata = createMetadata('/services/custom-software-erp');

export default function CustomSoftwareErpPage() {
  const serviceJsonLd = createServiceStructuredData({
    name: 'Custom CRM & Cloud ERP Solutions',
    description:
      'Custom CRM development (WhatsApp integrated), cloud ERP modernization, operational portals, and multi-tenant SaaS product development.',
    path: '/services/custom-software-erp',
  });

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Custom Software & ERP', path: '/services/custom-software-erp' },
  ];

  const faqSchema = createFAQStructuredData([...homepageFaqs]);

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqSchema} />
      <BreadcrumbJsonLd items={breadcrumbs} />

      <main className="overflow-x-clip bg-white text-[#0F172A]">
        <InnerPageHero
          title="Custom Software, Institutional ERP & SaaS Portals"
          description="Built for college directors, school principals, hospitality operators, and B2B founders replacing fragmented spreadsheets with custom student/parent portals, fee and attendance workflows, Hotel PMS, and WhatsApp-integrated CRMs."
          primaryCta={{ label: 'Request ERP Scoping Call', href: '/contact?service=custom-erp' }}
          secondaryCta={{ label: 'View ERP Case Studies', href: '/work' }}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: 'Custom Software & ERP' },
          ]}
        />

        {/* Quick Summary (SSR AEO Block) */}
        <div className="bg-white pt-10 sm:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AiSummary
              title="Custom Software & Institutional ERP Overview"
              summary="Software Lab engineers custom cloud software, college and school ERP portals, Hotel Property Management Systems (PMS), and WhatsApp-integrated CRMs for institutions and businesses in India. Modules replace disconnected spreadsheets with role-based workflows built around your team."
              bullets={[
                'Target Clients: College directors, school principals, hotel operators, and B2B operations leaders.',
                'Core Deliverables: Fee ledgers, attendance, parent-student portals, Hotel PMS, and multi-tenant SaaS.',
                'Campus Capabilities: Supports NEP 2020 credit tracking, NAAC reporting, and admissions workflows.',
                'How to Start: Book an ERP scoping demo or start with a Free SEO Audit for your admissions funnel.',
              ]}
            />
          </div>
        </div>

        {/* Modules Grid */}
        <section aria-label="Software and ERP Modules" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionBadge>Core Systems</SectionBadge>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
              Institutional ERP, Hotel PMS &amp; Cloud Software
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-blue-300">
                <div>
                  <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                    <GraduationCap className="size-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    College &amp; School ERP Portals
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">
                    Give leadership and staff one operational system for fee ledgers, daily attendance workflows, parent-student portals, NEP 2020 credit tracking, and NAAC reporting—paired with{' '}
                    <Link href="/industries/education-healthcare" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                      education and healthcare digital portals
                    </Link>
                    .
                  </p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs font-medium text-[#0F172A]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Fee, Attendance &amp; Parent-Student Workflows</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>NEP 2020 &amp; NAAC Reporting</span>
                  </li>
                </ul>
              </article>

              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-blue-300">
                <div>
                  <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                    <LayoutDashboard className="size-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Hotel PMS &amp; Operational Portals
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">
                    Eliminate spreadsheet errors with bespoke internal dashboards, Hotel Property Management Systems (PMS), automated approvals, billing workflows, and role-based staff permissions.
                  </p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs font-medium text-[#0F172A]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Role-Based Multi-User Access</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Automated Workflow &amp; PDF/Excel Exports</span>
                  </li>
                </ul>
              </article>

              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-blue-300 sm:col-span-2 lg:col-span-1">
                <div>
                  <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                    <Cloud className="size-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Multi-Tenant SaaS &amp; Attribution Backends
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">
                    Cloud platforms engineered for high concurrency, secure REST APIs,{' '}
                    <Link href="/services/web-development" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                      custom Next.js website development
                    </Link>
                    , and{' '}
                    <Link href="/services/web-analytics-tracking" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                      GA4, GTM, and Meta CAPI conversion tracking
                    </Link>
                    .
                  </p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs font-medium text-[#0F172A]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Scalable Cloud Infrastructure</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Enterprise Security &amp; Encryption</span>
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* CRM & Legacy ERP Modernization */}
        <section aria-labelledby="crm-erp-modernization-heading" className="border-y border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <SectionBadge>Enterprise Solutions</SectionBadge>
              <h2 id="crm-erp-modernization-heading" className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Custom CRM Development &amp; Legacy ERP Modernization
              </h2>
              <p className="mt-3 max-w-4xl text-sm leading-7 text-[#475569] sm:text-base">
                Off-the-shelf software often forces you to change your business to fit the tool. We build the tool to fit your business. From lightweight custom CRM development to comprehensive multi-tenant cloud ERP systems, we modernize how your data moves.
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <li className="flex items-center gap-2.5 rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-sm font-semibold text-[#0F172A]">
                  <CheckCircle2 className="size-4 shrink-0 text-[#2563EB]" />
                  <span>Custom CRM (WhatsApp integrated)</span>
                </li>
                <li className="flex items-center gap-2.5 rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-sm font-semibold text-[#0F172A]">
                  <CheckCircle2 className="size-4 shrink-0 text-[#2563EB]" />
                  <span>Cloud ERP Systems</span>
                </li>
                <li className="flex items-center gap-2.5 rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-sm font-semibold text-[#0F172A]">
                  <CheckCircle2 className="size-4 shrink-0 text-[#2563EB]" />
                  <span>SaaS Product Development</span>
                </li>
              </ul>
            </div>

            <div>
              <SectionBadge>How We Work</SectionBadge>
              <h2 id="erp-process-heading" className="mb-6 mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                From First Discussion to Ongoing Support
              </h2>
              <ProcessTimeline steps={homepageProcessSteps} />
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section aria-labelledby="erp-faq-heading" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <SectionBadge>FAQs</SectionBadge>
              <h2 id="erp-faq-heading" className="mb-6 mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Custom Software, ERP &amp; Engineering FAQs
              </h2>
              <FAQAccordion faqs={homepageFaqs} />
              <div className="mt-6 flex flex-wrap gap-4 border-t border-slate-200 pt-4 text-sm font-semibold">
                <Link href="/services/erp-development" className="inline-flex items-center gap-1 text-[#2563EB] hover:text-[#1D4ED8]">
                  <span>Custom ERP Development</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
                <Link href="/case-studies/college-portal" className="inline-flex items-center gap-1 text-[#2563EB] hover:text-[#1D4ED8]">
                  <span>University &amp; College Portal Case Study</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
                <Link href="/solutions/college-erp-software" className="inline-flex items-center gap-1 text-[#2563EB] hover:text-[#1D4ED8]">
                  <span>College ERP Software</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
                <Link href="/solutions/school-management-software" className="inline-flex items-center gap-1 text-[#2563EB] hover:text-[#1D4ED8]">
                  <span>School Management Software</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <AuditCtaBand
          title="Schedule a live Campus ERP demo or custom software scoping call"
          description="Discuss modules, timelines, and tailored deployment with our engineering lead—or start with a free 3-minute AI & Search audit."
          primaryLabel="Request ERP Demo"
          primaryHref="/contact?service=custom-erp"
          secondaryLabel="Free SEO Audit"
          secondaryHref="/#audit-form"
        />
      </main>
    </>
  );
}
