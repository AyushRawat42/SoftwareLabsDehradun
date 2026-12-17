import Link from 'next/link';
import { Activity, ArrowUpRight, CheckCircle2, Code2, ExternalLink, Search } from 'lucide-react';
import AiSummary from '@/components/AiSummary';
import { TrackedLink } from '@/components/analytics/TrackedLink';
import AuditCtaBand from '@/components/ui/AuditCtaBand';
import InnerPageHero from '@/components/ui/InnerPageHero';
import SectionBadge from '@/components/ui/SectionBadge';
import FAQAccordion from '@/components/FAQAccordion';
import {
  BreadcrumbJsonLd,
  createFAQStructuredData,
  JsonLd,
  ORGANIZATION_ID,
} from '@/components/JsonLd';
import { createMetadata, SITE_URL } from '@/lib/seo-config';

export const metadata = createMetadata('/dehradun');

const dehradunFaqs = [
  {
    question: 'How long does a custom Next.js website rebuild take for a Dehradun business or college?',
    answer:
      'Most corporate, clinic, and institutional Next.js rebuilds ship in two to four weeks. We handle URL and 301 redirect mapping, responsive UI, technical SEO setup, and GA4/GTM conversion tracking without taking your existing website offline.',
  },
  {
    question: 'Do you charge a flat monthly retainer or a percentage of ad spend?',
    answer:
      'We work on transparent, flat monthly retainers for technical SEO, local search, and Google/Meta Ads management rather than taking a percentage cut of your media budget. Your ad spend goes directly to Google or Meta.',
  },
  {
    question: 'How do local Dehradun SEO and Google Ads work together?',
    answer:
      'Google Search and Performance Max campaigns generate immediate inquiries for high-intent local searches across Dehradun and Uttarakhand, while technical SEO, Google Business Profile optimization, and fast Next.js landing pages build compounding organic rankings and lower cost per lead.',
  },
  {
    question: 'Can we meet in person in Dehradun or start via WhatsApp discovery?',
    answer:
      'Yes. Because our engineering studio is based in Dehradun, Uttarakhand, local founders, principals, and administrators can meet us in person or start with a quick 15-minute call or WhatsApp discovery session.',
  },
];

export default function DehradunPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Dehradun Web & SEO Agency', path: '/dehradun' },
  ];

  const dehradunServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Next.js Web Development, Technical SEO & Ads Retainers in Dehradun',
    serviceType: 'Web Development, Technical SEO, Google Ads & Conversion Tracking',
    description:
      'Dehradun-based web engineering and digital growth partner building fast Next.js websites, technical SEO, Google/Meta Ads, and GA4 tracking for local institutions & businesses.',
    url: `${SITE_URL}/dehradun`,
    provider: {
      '@id': ORGANIZATION_ID,
    },
    areaServed: [
      { '@type': 'City', name: 'Dehradun' },
      { '@type': 'AdministrativeArea', name: 'Uttarakhand' },
      { '@type': 'Country', name: 'India' },
    ],
  };

  return (
    <>
      <JsonLd data={dehradunServiceSchema} />
      <JsonLd data={createFAQStructuredData(dehradunFaqs)} />
      <BreadcrumbJsonLd items={breadcrumbs} />

      <main className="overflow-x-clip bg-white text-[#0F172A]">
        <InnerPageHero
          title="Local SEO, AEO, Next.js Web Development & Conversion Tracking in Dehradun"
          description="Built for Dehradun and Uttarakhand business owners, private colleges, schools, coaching institutes, hospitals, clinics, and hospitality brands that want an accountable local engineering and growth partner—with in-person consultations and flat monthly retainers."
          primaryCta={{ label: 'Free SEO Audit', href: '/#audit-form' }}
          secondaryCta={{ label: 'View Regional Case Studies', href: '/work' }}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Dehradun' },
          ]}
        />

        {/* Quick Summary (SSR AEO Block) */}
        <div className="bg-white pt-10 sm:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AiSummary
              title="Dehradun SEO, AEO & Web Agency Summary"
              summary="Software Lab is a local SEO, Answer Engine Optimization (AEO), and Next.js engineering partner in Dehradun, Uttarakhand. We work in-person and online with Dehradun colleges, clinics, academies, and hospitality brands to generate consistent calls and admission enquiries."
              bullets={[
                'Local Presence: Based in Dehradun, Uttarakhand with in-person or WhatsApp discovery sessions.',
                'Verified Regional Proof: SIMS College (252K+ impressions, 98/100 PageSpeed) & Aspire Academy (20+ Google calls, 20+ enquiries).',
                'Pricing Model: Transparent flat monthly retainers with zero percentage-of-ad-spend markup.',
                'How to Start: Request a Free SEO Audit for your Dehradun business or institution.',
              ]}
            />
          </div>
        </div>

        {/* Core Local Services */}
        <section aria-label="Core Dehradun Services" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionBadge>Dehradun, Uttarakhand</SectionBadge>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
              Local Search, Web Engineering &amp; Attribution Under One Roof
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-blue-300">
                <div>
                  <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                    <Code2 className="size-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Custom Next.js Websites &amp; Institutional Portals
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">
                    Replace slow templates with{' '}
                    <Link href="/services/web-development" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                      custom Next.js website development
                    </Link>{' '}
                    and{' '}
                    <Link href="/services/custom-software-erp" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                      custom college and school ERP portals
                    </Link>{' '}
                    engineered for mobile speed and inquiry capture.
                  </p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs font-medium text-[#0F172A]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>WordPress to Next.js Zero-Downtime Migrations</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Campus Portals, Hotel PMS &amp; Custom CRMs</span>
                  </li>
                </ul>
              </article>

              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-blue-300">
                <div>
                  <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                    <Search className="size-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Local SEO, AEO &amp; Google Ads Retainers
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">
                    Capture high-intent local buyers with{' '}
                    <Link href="/services/seo-digital-marketing" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                      technical SEO and Google Ads retainers
                    </Link>
                    , Google Business Profile optimization, and transparent flat monthly pricing.
                  </p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs font-medium text-[#0F172A]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Dehradun &amp; Uttarakhand Local Search Visibility</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Flat Monthly Retainer (Zero % Ad Spend Markup)</span>
                  </li>
                </ul>
              </article>

              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-blue-300 sm:col-span-2 lg:col-span-1">
                <div>
                  <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                    <Activity className="size-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    GA4, GTM &amp; Meta CAPI Lead Tracking
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">
                    Know which search queries and ads actually drive leads with{' '}
                    <Link href="/services/web-analytics-tracking" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                      GA4, GTM, and Meta CAPI conversion tracking setup
                    </Link>{' '}
                    covering forms, phone calls, and WhatsApp clicks.
                  </p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs font-medium text-[#0F172A]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Google Ads Enhanced Conversions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Deduplicated Server-Side Meta CAPI</span>
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* Local Proof */}
        <section aria-labelledby="dehradun-proof-heading" className="border-y border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <SectionBadge>Verified Regional Deployments</SectionBadge>
                <h2 id="dehradun-proof-heading" className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                  Dehradun &amp; Regional Institutions We Have Shipped For
                </h2>
              </div>
              <TrackedLink
                href="/work"
                eventName="case_study_click"
                eventParams={{ project_name: 'view_all_work' }}
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                <span>Explore all case studies</span>
                <ArrowUpRight className="size-4" />
              </TrackedLink>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              <article className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    <TrackedLink
                      href="/case-studies/sims-college"
                      eventName="case_study_click"
                      eventParams={{ project_name: 'SIMS College' }}
                      className="hover:text-[#2563EB]"
                    >
                      Sushila Institute of Medical Sciences
                    </TrackedLink>
                  </h3>
                  <a
                    href="https://sims.college/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#2563EB]"
                  >
                    sims.college <ExternalLink className="size-3" />
                  </a>
                </div>
                <p className="mt-2 text-sm leading-6 text-[#475569]">
                  Next.js App Router rebuild, technical SEO sprint, GA4/GTM tracking, and Google Ads restructuring for medical &amp; paramedical admissions.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-base font-bold text-[#0F172A]">
                  Mahadevi College of Pharmacy
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#475569]">
                  Custom Next.js institutional showcase and structured lead funnel guiding prospective pharmacy applicants directly to counselor inquiries.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    <TrackedLink
                      href="/case-studies/aspire-academy"
                      eventName="case_study_click"
                      eventParams={{ project_name: 'Aspire Academy' }}
                      className="hover:text-[#2563EB]"
                    >
                      Aspire Sports &amp; Defence Academy
                    </TrackedLink>
                  </h3>
                  <a
                    href="https://www.theaspireacademy.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#2563EB]"
                  >
                    theaspireacademy.in <ExternalLink className="size-3" />
                  </a>
                </div>
                <p className="mt-2 text-sm leading-6 text-[#475569]">
                  Mobile-first admissions portal for sports coaching and defence preparation with instant WhatsApp inquiry routing.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section aria-labelledby="dehradun-faq-heading" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <SectionBadge>Local FAQs</SectionBadge>
              <h2 id="dehradun-faq-heading" className="mb-6 mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Dehradun SEO, Web &amp; Growth Retainer FAQs
              </h2>
              <FAQAccordion faqs={dehradunFaqs} />
            </div>
          </div>
        </section>

        <AuditCtaBand
          title="Ready for an accountable local SEO & engineering partner in Dehradun?"
          description="Request a free 3-minute AI Visibility & Local SEO breakdown or book an in-person meeting in Dehradun."
          primaryLabel="Free SEO Audit"
          primaryHref="/#audit-form"
          secondaryLabel="Schedule Dehradun Audit"
          secondaryHref="/contact?service=local-growth"
        />
      </main>
    </>
  );
}
