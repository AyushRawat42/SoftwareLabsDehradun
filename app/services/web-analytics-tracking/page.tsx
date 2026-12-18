import Link from 'next/link';
import { Activity, ArrowUpRight, BarChart3, CheckCircle2, ExternalLink, Server } from 'lucide-react';
import AiSummary from '@/components/AiSummary';
import { TrackedLink } from '@/components/analytics/TrackedLink';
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
import { createMetadata } from '@/lib/seo-config';

export const metadata = createMetadata('/services/web-analytics-tracking');

const trackingFaqs = [
  {
    question: 'What is included in the fixed-scope GA4 + GTM + Meta CAPI Setup?',
    answer:
      'We implement a clean Google Tag Manager dataLayer architecture, configure GA4 Key Events for confirmed forms, tel: calls, and WhatsApp clicks, set up Google Ads Enhanced Conversions, and wire server-side Facebook Conversions API (Meta CAPI) with event_id deduplication.',
  },
  {
    question: 'Why do ad platforms under-report leads without server-side Meta CAPI?',
    answer:
      'Ad blockers and iOS Safari Intelligent Tracking Prevention strip browser-side cookies and block client pixels. Server-side tracking and Meta CAPI send verified conversion events directly from the server while deduplicating against browser events.',
  },
  {
    question: 'Can you track multi-step Next.js forms, phone calls, and WhatsApp buttons?',
    answer:
      'Yes. We instrument custom dataLayer.push events on verified API responses (not raw submit-button clicks) plus dedicated tel: and wa.me triggers so every channel reports cleanly without duplicates.',
  },
  {
    question: 'How do you verify that tracking works before we scale ad spend?',
    answer:
      'Every event is tested end-to-end in GTM Preview, GA4 DebugView, Google Ads diagnostics, and Meta Events Manager Test Events—confirming deduplicated browser/server parity before handoff.',
  },
];

export default function WebAnalyticsTrackingPage() {
  const serviceJsonLd = createServiceStructuredData({
    name: 'GA4, GTM & Meta CAPI Conversion Tracking Setup',
    serviceType: 'Conversion Tracking, Server-Side GTM, GA4 & Meta CAPI Setup',
    description:
      'Stop wasting ad spend on blind data. Server-side Meta Conversions API, GA4, and Google Tag Manager lead tracking for forms, calls, and WhatsApp clicks.',
    path: '/services/web-analytics-tracking',
  });

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'GA4, GTM & Meta CAPI Tracking', path: '/services/web-analytics-tracking' },
  ];

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={createFAQStructuredData(trackingFaqs)} />
      <BreadcrumbJsonLd items={breadcrumbs} />

      <main className="overflow-x-clip bg-white text-[#0F172A]">
        <InnerPageHero
          title="Fix Broken Attribution: Track Every Form, Call & WhatsApp Lead Accurately"
          description="Stop wasting ad budget on blind data. Software Lab sets up clean GA4 key events, Google Tag Manager dataLayers, Google Ads Enhanced Conversions, and deduplicated server-side Meta Conversions API—built to integrate with technical SEO, Google Ads, and fast Next.js websites."
          primaryCta={{ label: 'Book Free 15-Min Tracking Audit', href: '/contact?service=tracking-setup' }}
          secondaryCta={{ label: 'Read GA4 & Meta CAPI Guide', href: '/blog/ga4-gtm-conversion-tracking-for-b2b-lead-generation' }}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: 'Conversion Tracking Setup' },
          ]}
        />

        {/* Quick Summary (SSR AEO Block) */}
        <div className="bg-white pt-10 sm:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AiSummary
              title="GA4, GTM & Meta CAPI Tracking Overview"
              summary="Software Lab configures deterministic Google Tag Manager dataLayers, GA4 Key Events, Google Ads Enhanced Conversions, and deduplicated server-side Meta Conversions API (CAPI). Organizations gain verified attribution across every confirmed web form, phone call click, and WhatsApp lead."
              bullets={[
                'Target Clients: Colleges, clinics, and B2B teams losing mobile call or WhatsApp attribution.',
                'Core Deliverables: Server-side Meta CAPI with event_id deduplication, GA4 events, and Enhanced Conversions.',
                'QA Standard: Tested end-to-end in GTM Preview, GA4 DebugView, and Meta Test Events before handoff.',
                'How to Start: Request a Free SEO Audit or 15-minute conversion tracking inspection.',
              ]}
            />
          </div>
        </div>

        {/* Engagement Tiers */}
        <section aria-labelledby="tracking-tiers-heading" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionBadge>Productized Engagement Tiers</SectionBadge>
            <h2 id="tracking-tiers-heading" className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
              Fixed-Scope Tracking Implementation &amp; Attribution Retainers
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <article className="flex flex-col justify-between rounded-2xl border-2 border-blue-200 bg-[#F8FAFC] p-6 transition-colors hover:border-blue-400 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
                      <Server className="size-3.5" />
                      Tier 1 · Fixed-Scope Sprint
                    </span>
                    <span className="text-xs font-semibold text-[#0F172A]">Complete Setup</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                    Complete GA4 + GTM + Meta CAPI Setup
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569] sm:text-base">
                    End-to-end instrumentation for B2B, education, and healthcare lead funnels—deployed cleanly and QA-verified before handoff.
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5 text-sm text-[#0F172A]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Clean GTM container &amp; deterministic dataLayer event contract</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>GA4 key events for multi-step forms, phone calls &amp; WhatsApp taps</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Google Ads Enhanced Conversions with hashed first-party signals</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Server-side Facebook Conversions API (Meta CAPI) deduplication</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 border-t border-slate-200 pt-5">
                  <Link
                    href="/contact?service=tracking-setup"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    <span>Book the Fixed-Scope Tracking Sprint</span>
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </article>

              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors hover:border-blue-300 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                      <BarChart3 className="size-3.5 text-[#2563EB]" />
                      Tier 2 · Flat Monthly Retainer
                    </span>
                    <span className="text-xs font-semibold text-[#475569]">Ongoing Diagnostics</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                    Ongoing Attribution &amp; Funnel Diagnostics Retainer
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569] sm:text-base">
                    Continuous measurement governance so new landing pages, ad campaigns, and CRM workflows never break your conversion reporting.
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5 text-sm text-[#0F172A]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Monthly GTM tag audits &amp; duplicate-event regression checks</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Landing-page funnel drop-off analysis across mobile &amp; desktop</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>CRM / admissions inquiry &amp; ad-platform lead reconciliation</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Consent Mode v2 &amp; Looker Studio executive attribution views</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
                  <Link
                    href="/contact?service=tracking-setup"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    <span>Inquire About Tracking Retainer</span>
                    <ArrowUpRight className="size-4" />
                  </Link>
                  <Link
                    href="/services/seo-digital-marketing"
                    className="text-xs font-semibold text-[#475569] hover:text-[#2563EB]"
                  >
                    Pair With SEO &amp; Ads →
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Proof Block */}
        <section aria-labelledby="tracking-proof-heading" className="border-y border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <SectionBadge>
                  <Activity className="size-3.5" />
                  Production Deployments
                </SectionBadge>
                <h2 id="tracking-proof-heading" className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                  End-to-End GTM, GA4 &amp; Lead Funnel Implementations
                </h2>
              </div>
              <TrackedLink
                href="/work"
                eventName="case_study_click"
                eventParams={{ project_name: 'view_all_work' }}
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                <span>Explore portfolio</span>
                <ArrowUpRight className="size-4" />
              </TrackedLink>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    <TrackedLink
                      href="/case-studies/sims-college"
                      eventName="case_study_click"
                      eventParams={{ project_name: 'SIMS College' }}
                      className="hover:text-[#2563EB]"
                    >
                      Sushila Institute of Medical Sciences (SIMS)
                    </TrackedLink>
                  </h3>
                  <a
                    href="https://sims.college/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#2563EB]"
                  >
                    www.sims.college <ExternalLink className="size-3" />
                  </a>
                </div>
                <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                  Full GTM, GA4, Google Search Console, and Google Ads conversion tracking deployed natively alongside the Next.js App Router admissions funnel.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  Mahadevi College of Pharmacy
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                  Custom Next.js lead funnel wired with GTM, GA4, and Search Console verification so every prospective student inquiry is captured cleanly.
                </p>
              </article>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs font-semibold">
              <Link href="/blog/whatsapp-call-form-conversion-tracking-ga4-gtm" className="text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                Track WhatsApp, Call &amp; Form Leads in GA4 &amp; GTM →
              </Link>
              <Link href="/blog/ga4-gtm-conversion-tracking-for-b2b-lead-generation" className="text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                Read our complete GA4, GTM &amp; Meta CAPI Setup Guide →
              </Link>
              <Link href="/contact?service=tracking-setup" className="text-[#475569] hover:text-[#2563EB]">
                Schedule Tracking Audit →
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section aria-labelledby="tracking-faq-heading" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <SectionBadge>FAQs</SectionBadge>
              <h2 id="tracking-faq-heading" className="mb-6 mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Conversion Tracking &amp; Attribution FAQs
              </h2>
              <FAQAccordion faqs={trackingFaqs} />
              <p className="mt-6 border-t border-slate-200 pt-4 text-sm text-[#475569]">
                Combine clean attribution with{' '}
                <Link href="/services/seo-digital-marketing" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                  technical SEO &amp; Google Ads retainers
                </Link>{' '}
                and{' '}
                <Link href="/services/web-development" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                  fast Next.js lead-gen websites
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <AuditCtaBand
          badge="Free Tracking & AI Audit"
          title="Seeing inflated conversions or missing WhatsApp & phone leads in GA4?"
          description="Request a free 3-minute AI Visibility audit or book a 15-minute inspection of your GTM container and Meta CAPI deduplication."
          primaryLabel="Free SEO Audit"
          primaryHref="/#audit-form"
          secondaryLabel="Book 15-Min Tracking Audit"
          secondaryHref="/contact?service=tracking-setup"
        />
      </main>
    </>
  );
}
