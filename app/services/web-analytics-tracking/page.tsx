import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  Phone,
  Server,
} from 'lucide-react';
import PageContainer from '@/components/PageContainer';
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

      <PageContainer>
        {/* Hero */}
        <section className="text-left">
          <nav aria-label="Breadcrumbs" className="mb-2 flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#10A5B5]">Home</Link>
            <span>/</span>
            <span className="font-semibold text-[#0F2D54]">Conversion Tracking Setup</span>
          </nav>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#10A5B5]/30 bg-[#10A5B5]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0d8592]">
            GA4 · Google Tag Manager · Meta CAPI · India &amp; Global
          </div>
          <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F2D54] sm:text-4xl lg:text-5xl">
            Fix Broken Attribution: Track Every Form, Call &amp; WhatsApp Lead Accurately
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Stop wasting ad budget on blind data. Software Lab sets up clean GA4 key events, Google Tag Manager dataLayers, Google Ads Enhanced Conversions, and deduplicated server-side Meta Conversions API—built to integrate with{' '}
            <Link href="/services/seo-digital-marketing" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              technical SEO &amp; Google Ads retainers
            </Link>{' '}
            and{' '}
            <Link href="/services/web-development" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              custom Next.js web applications
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              href="/contact?service=tracking-setup"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2D54] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#143e74] sm:text-sm"
            >
              Book Free 15-Min Tracking Audit <ArrowRight className="size-3.5" />
            </Link>
            <Link
              href="/blog/ga4-gtm-conversion-tracking-for-b2b-lead-generation"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2D54] transition-colors hover:border-[#10A5B5] sm:text-sm"
            >
              Read GA4 &amp; Meta CAPI Setup Guide
            </Link>
          </div>
        </section>

        {/* Two Productized Engagement Tiers */}
        <section aria-labelledby="tracking-tiers-heading" className="my-6">
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0d8592]">
              Productized Engagement Tiers
            </p>
            <h2 id="tracking-tiers-heading" className="mt-1 font-display text-xl font-bold text-[#0F2D54] sm:text-2xl">
              Fixed-Scope Tracking Implementation &amp; Attribution Retainers
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Tier 1 */}
            <article className="flex flex-col justify-between rounded-xl border-2 border-[#10A5B5]/50 bg-white p-5 shadow-xs transition-all hover:border-[#10A5B5] hover:shadow-md sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10A5B5]/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0d8592]">
                    <Server className="size-3.5" />
                    Tier 1 · Fixed-Scope Sprint
                  </span>
                  <span className="text-xs font-semibold text-[#0F2D54]">Complete Setup</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0F2D54] sm:text-xl">
                  Complete GA4 + GTM + Meta CAPI Setup
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  End-to-end instrumentation for B2B, education, and healthcare lead funnels—deployed cleanly and QA-verified before handoff.
                </p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700 sm:text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Clean GTM container &amp; deterministic dataLayer event contract</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>GA4 key events for multi-step forms, phone calls &amp; WhatsApp taps</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Google Ads Enhanced Conversions with hashed first-party signals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Server-side Facebook Conversions API (Meta CAPI) deduplication</span>
                  </li>
                </ul>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100">
                <Link
                  href="/contact?service=tracking-setup"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D54] hover:text-[#0d8592] sm:text-sm"
                >
                  Book the Fixed-Scope Tracking Sprint <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </article>

            {/* Tier 2 */}
            <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#0F2D54]/50 hover:shadow-md sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F2D54]/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0F2D54]">
                    <BarChart3 className="size-3.5" />
                    Tier 2 · Flat Monthly Retainer
                  </span>
                  <span className="text-xs font-semibold text-slate-600">Ongoing Diagnostics</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0F2D54] sm:text-xl">
                  Ongoing Attribution &amp; Funnel Diagnostics Retainer
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Continuous measurement governance so new landing pages, ad campaigns, and CRM workflows never break your conversion reporting.
                </p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700 sm:text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Monthly GTM tag audits &amp; duplicate-event regression checks</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Landing-page funnel drop-off analysis across mobile &amp; desktop</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>CRM / admissions inquiry &amp; ad-platform lead reconciliation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Consent Mode v2 &amp; Looker Studio executive attribution views</span>
                  </li>
                </ul>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <Link
                  href="/contact?service=tracking-setup"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D54] hover:text-[#0d8592] sm:text-sm"
                >
                  Inquire About Tracking Retainer <ArrowRight className="size-3.5" />
                </Link>
                <Link
                  href="/services/seo-digital-marketing"
                  className="text-xs font-medium text-slate-600 hover:text-[#0F2D54]"
                >
                  Pair With SEO &amp; Ads →
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* Mid-Page Audit CTA */}
        <section
          aria-label="Free Conversion Tracking Audit"
          className="my-6 rounded-xl border-2 border-[#10A5B5]/40 bg-gradient-to-br from-[#0F2D54] to-[#0A1729] p-5 text-white shadow-sm sm:p-6"
        >
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#8de4e9]">
                Free 15-Minute Tracking Audit
              </p>
              <p className="mt-1 font-display text-lg font-bold sm:text-xl">
                Seeing inflated conversions or missing WhatsApp &amp; phone leads in GA4?
              </p>
              <p className="mt-1 max-w-2xl text-xs text-slate-200 sm:text-sm">
                We will inspect your live GTM container, GA4 Key Events, Google Ads Enhanced Conversions, and Meta CAPI deduplication in 15 minutes.
              </p>
            </div>
            <Link
              href="/contact?service=tracking-setup"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#10A5B5] px-4 py-2.5 text-xs font-semibold text-[#082c19] transition-colors hover:bg-[#19b7c8] sm:text-sm"
            >
              Book 15-Min Tracking Audit <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </section>

        {/* Proof Block */}
        <section
          aria-labelledby="tracking-proof-heading"
          className="my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#10A5B5]/30 bg-[#10A5B5]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0d8592]">
                <Activity className="size-3.5" />
                Production Deployments
              </div>
              <h2
                id="tracking-proof-heading"
                className="mt-3 font-display text-xl font-bold tracking-tight text-[#0F2D54] sm:text-2xl"
              >
                End-to-End GTM, GA4 &amp; Lead Funnel Implementations
              </h2>
            </div>
            <Link href="/work" className="text-xs font-semibold text-[#0F2D54] hover:text-[#0d8592] sm:text-sm">
              Explore portfolio →
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <article className="rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[#0F2D54]">
                  <Link href="/case-studies/sims-college" className="hover:text-[#0d8592]">
                    Sushila Institute of Medical Sciences (SIMS)
                  </Link>
                </h3>
                <a
                  href="https://sims.college/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0F2D54]"
                >
                  www.sims.college <ExternalLink className="size-3" />
                </a>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Full GTM, GA4, Google Search Console, and Google Ads conversion tracking deployed natively alongside the Next.js App Router admissions funnel.
              </p>
            </article>

            <article className="rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <h3 className="font-display text-base font-bold text-[#0F2D54]">
                Mahadevi College of Pharmacy
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Custom Next.js lead funnel wired with GTM, GA4, and Search Console verification so every prospective student inquiry is captured cleanly.
              </p>
            </article>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold">
            <Link
              href="/blog/ga4-gtm-conversion-tracking-for-b2b-lead-generation"
              className="text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]"
            >
              Read our complete GA4, GTM &amp; Meta CAPI Setup Guide →
            </Link>
            <Link href="/contact?service=tracking-setup" className="text-[#0d8592] hover:underline">
              Schedule Tracking Audit
            </Link>
          </div>
        </section>

        {/* FAQs + Cross-Links */}
        <section aria-labelledby="tracking-faq-heading" className="my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <h2 id="tracking-faq-heading" className="mb-4 font-display text-xl font-bold text-[#0F2D54] sm:text-2xl">
            Conversion Tracking &amp; Attribution FAQs
          </h2>
          <FAQAccordion faqs={trackingFaqs} />
          <p className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-600 sm:text-sm">
            Combine clean attribution with{' '}
            <Link href="/services/seo-digital-marketing" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-2 hover:text-[#0d8592]">
              technical SEO &amp; Google Ads retainers
            </Link>{' '}
            and{' '}
            <Link href="/services/web-development" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-2 hover:text-[#0d8592]">
              fast Next.js lead-gen websites
            </Link>
            .
          </p>
        </section>

        {/* Bottom CTA Banner */}
        <section className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-base font-bold text-[#0F2D54] sm:text-lg">
                Fix broken conversion tracking before spending another rupee on ads
              </p>
              <p className="text-xs text-slate-600 sm:text-sm">
                Book a free 15-minute audit of your GA4, GTM, and Meta CAPI implementation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/contact?service=tracking-setup"
                className="inline-flex items-center justify-center rounded-md bg-[#0F2D54] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#143e74] sm:text-sm"
              >
                Free 15-Min Tracking Audit <ArrowRight className="ml-1.5 size-3.5" />
              </Link>
              <a
                href="https://wa.me/919870871386?text=Hello%20Software%20Lab,%20I%20need%20help%20with%20GA4,%20GTM%20and%20Meta%20CAPI%20tracking."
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
