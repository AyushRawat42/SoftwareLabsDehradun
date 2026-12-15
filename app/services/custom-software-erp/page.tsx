import Link from 'next/link';
import { ArrowRight, CheckCircle2, Cloud, GraduationCap, LayoutDashboard, MessageSquare, Phone } from 'lucide-react';
import PageContainer from '@/components/PageContainer';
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

      <PageContainer>
        {/* Header Section */}
        <section className="text-left">
          <nav aria-label="Breadcrumbs" className="mb-2 flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#10A5B5]">Home</Link>
            <span>/</span>
            <span className="font-semibold text-[#0F2D54]">Custom Software &amp; ERP</span>
          </nav>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#10A5B5]/30 bg-[#10A5B5]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0d8592]">
            For Institutional Directors &amp; Operations Leaders · India
          </div>
          <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F2D54] sm:text-4xl lg:text-5xl">
            Custom Software, Institutional ERP &amp; SaaS Portals
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Built for college directors, school principals, hospitality operators, and B2B founders replacing fragmented spreadsheets with custom student/parent portals, fee and attendance workflows, Hotel PMS, and WhatsApp-integrated CRMs.
          </p>
        </section>

        {/* 3-Card Grid */}
        <section
          aria-label="Software and ERP Modules"
          className="my-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {/* Card 1 */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-[#10A5B5]/60 hover:shadow-md sm:p-5">
            <div>
              <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-slate-100 text-[#10A5B5]">
                <GraduationCap className="size-5" />
              </div>
              <h2 className="font-display text-base font-bold text-[#0F2D54] sm:text-lg">
                College &amp; School ERP Portals
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Give leadership and staff one operational system for fee ledgers, daily attendance workflows, parent-student portals, NEP 2020 credit tracking, and NAAC reporting—paired with{' '}
                <Link href="/industries/education-healthcare" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-2 hover:text-[#0d8592]">
                  education and healthcare digital portals
                </Link>
                .
              </p>
            </div>
            <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>Fee, Attendance &amp; Parent-Student Workflows</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>NEP 2020 &amp; NAAC Binary Reporting</span>
              </li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-[#10A5B5]/60 hover:shadow-md sm:p-5">
            <div>
              <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-slate-100 text-[#10A5B5]">
                <LayoutDashboard className="size-5" />
              </div>
              <h2 className="font-display text-base font-bold text-[#0F2D54] sm:text-lg">
                Hotel PMS &amp; Operational Portals
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Eliminate spreadsheet errors with bespoke internal dashboards, Hotel Property Management Systems (PMS), automated approvals, billing workflows, and role-based staff permissions.
              </p>
            </div>
            <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>Role-Based Multi-User Access</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>Automated Workflow &amp; PDF/Excel Exports</span>
              </li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-[#10A5B5]/60 hover:shadow-md sm:p-5 sm:col-span-2 lg:col-span-1">
            <div>
              <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-slate-100 text-[#10A5B5]">
                <Cloud className="size-5" />
              </div>
              <h2 className="font-display text-base font-bold text-[#0F2D54] sm:text-lg">
                Multi-Tenant SaaS &amp; Attribution-Ready Backends
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Cloud platforms engineered for high concurrency, secure REST APIs,{' '}
                <Link href="/services/web-development" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-2 hover:text-[#0d8592]">
                  custom Next.js website development
                </Link>
                , and{' '}
                <Link href="/services/web-analytics-tracking" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-2 hover:text-[#0d8592]">
                  GA4, GTM, and Meta CAPI conversion tracking setup
                </Link>
                .
              </p>
            </div>
            <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>Scalable Cloud Infrastructure</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>Enterprise Security &amp; Encryption</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Custom CRM Development & Legacy ERP Modernization (SEO Block) */}
        <section
          aria-labelledby="crm-erp-modernization-heading"
          className="my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#10A5B5]/30 bg-[#10A5B5]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0d8592]">
            Enterprise Solutions
          </div>
          <h2
            id="crm-erp-modernization-heading"
            className="mt-3 font-display text-xl font-bold tracking-tight text-[#0F2D54] sm:text-2xl"
          >
            Custom CRM Development &amp; Legacy ERP Modernization
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Off-the-shelf software often forces you to change your business to fit the tool. We build the tool to fit your business. From lightweight custom CRM development to comprehensive multi-tenant cloud ERP systems, we modernize how your data moves.
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <li className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs font-semibold text-[#0F2D54] sm:text-sm">
              <CheckCircle2 className="size-4 shrink-0 text-[#10A5B5]" />
              <span>Custom CRM Development (WhatsApp integrated)</span>
            </li>
            <li className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs font-semibold text-[#0F2D54] sm:text-sm">
              <CheckCircle2 className="size-4 shrink-0 text-[#10A5B5]" />
              <span>Cloud ERP Systems</span>
            </li>
            <li className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs font-semibold text-[#0F2D54] sm:text-sm">
              <CheckCircle2 className="size-4 shrink-0 text-[#10A5B5]" />
              <span>SaaS Product Development</span>
            </li>
          </ul>
        </section>

        {/* 7-Step Engineering Workflow & General Software/ERP FAQs (migrated from homepage) */}
        <section aria-labelledby="erp-process-heading" className="my-6">
          <div className="mb-5 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0d8592]">How We Work</p>
            <h2 id="erp-process-heading" className="mt-1 font-display text-xl font-bold text-[#0F2D54] sm:text-2xl">
              From First Discussion to Ongoing Support
            </h2>
          </div>
          <ProcessTimeline steps={homepageProcessSteps} />
        </section>

        <section aria-labelledby="erp-faq-heading" className="my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0d8592]">FAQs</p>
          <h2 id="erp-faq-heading" className="mb-5 mt-1 font-display text-xl font-bold text-[#0F2D54] sm:text-2xl">
            Custom Software, ERP &amp; Engineering FAQs
          </h2>
          <FAQAccordion faqs={homepageFaqs} />
        </section>

        {/* Action Banner */}
        <section className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-base font-bold text-[#0F2D54] sm:text-lg">
                Schedule a live Campus ERP demo or custom software scoping call
              </p>
              <p className="text-xs text-slate-600 sm:text-sm">
                Discuss modules, timelines, and tailored deployment with our engineering lead.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/contact?service=custom-erp"
                className="inline-flex items-center justify-center rounded-md bg-[#0F2D54] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#143e74] sm:text-sm"
              >
                Request ERP Demo <ArrowRight className="ml-1.5 size-3.5" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F2D54] transition-colors hover:bg-slate-100 sm:text-sm"
              >
                View ERP Case Studies
              </Link>
              <a
                href="https://wa.me/919870871386?text=Hello%20The%20Software%20Lab,%20I%20would%20like%20to%20request%20an%20ERP%20demo."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F2D54] transition-colors hover:bg-slate-100 sm:text-sm"
              >
                <MessageSquare className="size-3.5 text-[#25D366]" />
                WhatsApp
              </a>
              <a
                href="tel:+919870871386"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#0F2D54] sm:text-sm ml-1"
              >
                <Phone className="size-3.5 text-[#10A5B5]" />
                +91 98708 71386
              </a>
            </div>
          </div>
        </section>
      </PageContainer>
    </>
  );
}
