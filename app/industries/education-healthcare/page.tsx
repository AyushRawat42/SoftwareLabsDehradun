import Link from 'next/link';
import { CheckCircle2, GraduationCap, HeartPulse, Hospital } from 'lucide-react';
import AiSummary from '@/components/AiSummary';
import AuditCtaBand from '@/components/ui/AuditCtaBand';
import InnerPageHero from '@/components/ui/InnerPageHero';
import SectionBadge from '@/components/ui/SectionBadge';
import { BreadcrumbJsonLd, createServiceStructuredData, JsonLd } from '@/components/JsonLd';
import { createMetadata } from '@/lib/seo-config';

export const metadata = createMetadata('/industries/education-healthcare');

export default function EducationHealthcarePage() {
  const serviceJsonLd = createServiceStructuredData({
    name: 'Web Portals, Admissions & ERP for Education and Healthcare',
    description:
      'Modern websites, admissions lead generation and campus ERP automation for colleges, universities, medical institutes and hospitals in India.',
    path: '/industries/education-healthcare',
  });

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Capabilities', path: '/services' },
    { name: 'Education & Healthcare', path: '/industries/education-healthcare' },
  ];

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <BreadcrumbJsonLd items={breadcrumbs} />

      <main className="overflow-x-clip bg-white text-[#0F172A]">
        <InnerPageHero
          title="Next.js Admissions Portals, Conversion Tracking & ERP for Education & Healthcare"
          description="Built for college directors, school principals, hospital administrators, and clinic founders who need faster inquiry websites, local SEO & AI Search (AEO) visibility, accurate call and WhatsApp attribution, and reliable campus or operational software."
          primaryCta={{ label: 'Free SEO Audit', href: '/#audit-form' }}
          secondaryCta={{ label: 'Explore Case Studies', href: '/work' }}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Capabilities', href: '/services' },
            { label: 'Education & Healthcare' },
          ]}
        />

        {/* Quick Summary (SSR AEO Block) */}
        <div className="bg-white pt-10 sm:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AiSummary
              title="Education & Healthcare Growth Overview"
              summary="Software Lab helps college directors, school principals, and clinic founders capture daily student and patient inquiries through SEO, Answer Engine Optimization (AEO), fast Next.js admissions websites, verified call and WhatsApp conversion tracking, and institutional ERP portals."
              bullets={[
                'Admissions & OPD Portals: Mobile-first Next.js websites built for fast inquiry capture.',
                'Attribution Setup: GA4, GTM, and Meta CAPI tracking for calls, WhatsApp taps, and forms.',
                'Verified Education Proof: SIMS College (252K+ impressions, 98/100 speed) & Aspire Academy (20+ Google calls, 20+ enquiries).',
                'How to Start: Begin with a Free SEO Audit to benchmark search and AI visibility.',
              ]}
            />
          </div>
        </div>

        <section aria-label="Institutional and Healthcare Decision-Maker Solutions" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionBadge>Industry Solutions</SectionBadge>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
              Purpose-Built Systems for Colleges, Schools &amp; Clinics
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-blue-300">
                <div>
                  <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                    <GraduationCap className="size-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Admissions &amp; Patient-Inquiry Next.js Websites
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">
                    Replace slow legacy sites with{' '}
                    <Link href="/services/web-development" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                      custom Next.js website development
                    </Link>{' '}
                    built around instant mobile inquiries, structured department directories, and 30-second counselor callbacks.
                  </p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs font-medium text-[#0F172A]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>High-Converting Admissions &amp; OPD Landing Flows</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Built for College, School &amp; Hospital Teams</span>
                  </li>
                </ul>
              </article>

              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-blue-300">
                <div>
                  <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                    <HeartPulse className="size-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Call, WhatsApp &amp; Form Conversion Tracking
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">
                    Stop wasting admissions and healthcare ad budgets. We pair{' '}
                    <Link href="/services/seo-digital-marketing" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                      technical SEO and Google Ads retainers
                    </Link>{' '}
                    with{' '}
                    <Link href="/services/web-analytics-tracking" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                      GA4, GTM, and Meta CAPI conversion tracking setup
                    </Link>
                    .
                  </p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs font-medium text-[#0F172A]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Call, WhatsApp &amp; Lead Form Attribution</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Local Healthcare &amp; Admissions Search Visibility</span>
                  </li>
                </ul>
              </article>

              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-blue-300 sm:col-span-2 lg:col-span-1">
                <div>
                  <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                    <Hospital className="size-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Student/Parent Portals &amp; Institutional ERP
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">
                    Eliminate manual spreadsheets with{' '}
                    <Link href="/services/custom-software-erp" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                      custom college and school ERP portals
                    </Link>{' '}
                    covering student/parent dashboards, fee ledgers, attendance workflows, and role-based staff reporting.
                  </p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs font-medium text-[#0F172A]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Fee, Attendance &amp; Parent Communication Workflows</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>NEP 2020 &amp; NAAC Institutional Administration</span>
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <AuditCtaBand
          title="Plan your institution's AI search growth, tracking, or campus ERP upgrade"
          description="Request a free 3-minute AI Visibility & Local SEO audit or review our SIMS College and Aspire Academy deployments."
          primaryLabel="Free SEO Audit"
          primaryHref="/#audit-form"
          secondaryLabel="Discuss Institutional Project"
          secondaryHref="/contact?service=custom-erp"
        />
      </main>
    </>
  );
}
