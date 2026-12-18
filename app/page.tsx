import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  ZapOff,
} from 'lucide-react';
import AiSummary from '@/components/AiSummary';
import { TrackedLink } from '@/components/analytics/TrackedLink';
import AuditRequestForm from '@/components/AuditRequestForm';
import BlindspotVisual from '@/components/home/BlindspotVisual';
import HeroVisibilityVisual from '@/components/home/HeroVisibilityVisual';
import InteractiveServicesRows from '@/components/home/InteractiveServicesRows';
import MarqueeStrip from '@/components/home/MarqueeStrip';
import { homepageServicesStructuredData, JsonLd } from '@/components/JsonLd';
import { createMetadata } from '@/lib/seo-config';

export const metadata = createMetadata('/');

const blindspotCallouts = [
  {
    title: 'Paid Ads Stop When You Stop Paying',
    description: 'Organic SEO and AEO build an asset that brings in inquiries 24/7.',
    icon: ZapOff,
  },
  {
    title: "Old SEO Isn't Enough",
    description: 'Stuffing keywords into blogs won’t get your brand cited by AI engines.',
    icon: Bot,
  },
  {
    title: 'Zero Fluff, Real Communication',
    description:
      'No confusing jargon or disappearing for 6 months—just clear monthly reporting tied to calls, form fills, and visits.',
    icon: MessageSquare,
  },
] as const;

const processSteps = [
  {
    step: '01',
    title: 'Free AI & Search Audit',
    description:
      '3-minute custom video showing where you rank, what AI says about your brand, and the top 3 fixes to beat competitors.',
  },
  {
    step: '02',
    title: 'The 90-Day Foundation Sprint',
    description:
      'Technical blockers fixed, Google Maps profile optimized, and AEO-ready pages published for your highest-margin services.',
  },
  {
    step: '03',
    title: 'Compounding Growth',
    description: 'Monthly tracking focused on phone calls, admission forms, and booked appointments.',
  },
] as const;

export default function HomePage() {
  return (
    <>
      <JsonLd data={homepageServicesStructuredData} />

      <main className="overflow-x-clip bg-white text-[#0F172A]">
        {/* 1. Hero Section (Dark Navy #0B1B34, Reference Split Hero Layout) */}
        <section className="relative overflow-hidden bg-[#0B1B34] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(30,58,138,0.45),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(37,99,235,0.22),transparent_50%)]"
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:px-8 lg:py-20">
            <div>
              <h1 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.3rem]">
                Get Recommended by Google and AI—Turn Local Searches Into Daily Inquiries.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                Your future customers aren&apos;t just Googling anymore—they&apos;re asking ChatGPT, Perplexity, and Google AI Overviews who to trust. Software Lab combines Technical SEO, Answer Engine Optimization (AEO), Next.js web engineering, and GA4 conversion tracking so institutions and businesses capture high-intent leads without burning cash on ads.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <TrackedLink
                  href="#audit-form"
                  eventName="cta_click"
                  eventParams={{ location: 'hero' }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-center text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition-colors hover:bg-[#1D4ED8] sm:text-base"
                >
                  <span>Free SEO Audit</span>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                </TrackedLink>

                <Link
                  href="#results"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:border-[#38BDF8]/60 hover:bg-white/10 sm:text-base"
                >
                  <span>See Local Results</span>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-[#38BDF8]" />
                </Link>
              </div>

              <p className="mt-3.5 text-xs leading-5 text-slate-400 sm:text-sm">
                See which competitors AI recommends over you right now. No sales pitch—just a custom video breakdown.
              </p>
            </div>

            <HeroVisibilityVisual />
          </div>
        </section>

        {/* Quick Summary (SSR AEO Block) */}
        <div className="bg-white pt-10 sm:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AiSummary
              title="What Software Lab Does"
              summary="Software Lab is an engineering-led Technical SEO, Answer Engine Optimization (AEO), Next.js web development, and GA4 conversion tracking studio. We help colleges, clinics, academies, and B2B organizations rank in Google Search and Maps while earning brand citations across ChatGPT, Perplexity, and Google AI Overviews."
              bullets={[
                'Core Capabilities: Technical SEO, Answer Engine Optimization (AEO), Next.js web builds, custom ERP portals, and GA4/GTM conversion tracking.',
                'Verified SIMS College Proof: 252K+ organic impressions, 2,776 clicks (89% mobile), Avg. Position 2.3, and 839 Top-10 queries in 6 months.',
                'Verified Aspire Academy Proof: 20+ direct Google calls and 20+ website enquiries backed by a 97/100 mobile speed build.',
                'Engagement Model: Month-to-month terms with zero 12-month lock-in contracts; start with a Free SEO Audit.',
              ]}
            />
          </div>
        </div>

        {/* 2. The Problem — "The AI Blindspot" (White #FFFFFF, Reference 2-Column Pill-Frame Layout) */}
        <section aria-labelledby="problem-heading" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2
                id="problem-heading"
                className="font-display text-2xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl"
              >
                Ranking on Page 2—or Being Invisible to AI—Is Costing You Customers Every Day.
              </h2>
              <span className="mt-4 inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                The AI Blindspot
              </span>
            </div>

            <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <BlindspotVisual />

              <div>
                <p className="text-base leading-7 text-[#475569] sm:text-lg sm:leading-8">
                  When a parent searches &ldquo;best paramedical college near me&rdquo; or a patient asks ChatGPT &ldquo;top sports physiotherapy clinic near me,&rdquo; only 2–3 businesses get recommended. If your website isn&apos;t structured for Answer Engine Optimization (AEO) and Local SEO, you are handing ready-to-buy customers directly to your competitors.
                </p>

                <div className="mt-7 space-y-4">
                  {blindspotCallouts.map(({ title, description, icon: Icon }) => (
                    <div
                      key={title}
                      className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors hover:border-blue-300"
                    >
                      <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                        <Icon aria-hidden="true" className="size-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#0F172A] sm:text-lg">
                          {title}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-[#475569]">
                          {description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-7">
                  <TrackedLink
                    href="#audit-form"
                    eventName="cta_click"
                    eventParams={{ location: 'problem_section' }}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-colors hover:bg-[#1D4ED8] sm:text-base"
                  >
                    <span>Check My AI Visibility</span>
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </TrackedLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Marquee Strip */}
        <MarqueeStrip />

        {/* 3. What We Do — Interactive Numbered Rows (#F8FAFC, Reference 01 / 02 / 03 Layout) */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="scroll-mt-20 bg-[#F8FAFC] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2
                id="services-heading"
                className="font-display text-2xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl"
              >
                Built to Capture High-Intent Local Traffic
              </h2>
              <span className="mt-4 inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                What We Do
              </span>
            </div>

            <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white/80 shadow-xs">
              <InteractiveServicesRows />
            </div>

            <div className="mt-8 flex flex-col items-center gap-4 text-center">
              <TrackedLink
                href="/services"
                eventName="service_click"
                eventParams={{ service_name: 'view_all_capabilities' }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
              >
                <span>
                  Looking for Next.js development, custom ERP portals, Google Ads, or GA4 tracking? View all capabilities
                </span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </TrackedLink>
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
                <Link
                  href="/services/erp-development"
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-[#0F172A] transition-colors hover:border-blue-300 hover:text-[#2563EB]"
                >
                  Custom ERP Development →
                </Link>
                <Link
                  href="/blog/whatsapp-call-form-conversion-tracking-ga4-gtm"
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-[#0F172A] transition-colors hover:border-blue-300 hover:text-[#2563EB]"
                >
                  WhatsApp, Call &amp; Form GA4 Tracking →
                </Link>
                <Link
                  href="/blog/ga4-gtm-conversion-tracking-for-b2b-lead-generation"
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-[#0F172A] transition-colors hover:border-blue-300 hover:text-[#2563EB]"
                >
                  B2B GA4 &amp; GTM Setup Guide →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Proof & Local Results (#FFFFFF, id="results") */}
        <section
          id="results"
          aria-labelledby="results-heading"
          className="scroll-mt-20 bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2
                id="results-heading"
                className="font-display text-2xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl"
              >
                Proven Results for Institutions &amp; Growing Organizations
              </h2>
              <span className="mt-4 inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                Verified Proof
              </span>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {/* Case Study 1: SIMS College */}
              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-xs transition-colors hover:border-blue-300 sm:p-8">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                    <TrackedLink
                      href="/case-studies/sims-college"
                      eventName="case_study_click"
                      eventParams={{ project_name: 'SIMS College' }}
                      className="hover:text-[#2563EB]"
                    >
                      Nursing &amp; Medical College
                    </TrackedLink>
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-[#0F172A]">
                      SIMS College · Medical Education
                    </span>
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      98/100 PageSpeed
                    </span>
                  </div>

                  <dl className="mt-5 space-y-4">
                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        The Challenge
                      </dt>
                      <dd className="mt-1 text-sm leading-6 text-[#475569]">
                        High dependence on expensive admission ads and low visibility for non-branded course searches.
                      </dd>
                    </div>

                    <div className="rounded-xl border border-blue-200 bg-white p-4">
                      <dt className="text-xs font-bold uppercase tracking-wider text-blue-700">
                        The Result
                      </dt>
                      <dd className="mt-2.5 space-y-3">
                        <div className="flex flex-wrap gap-2">
                          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                            252K+ Organic Impressions (252,362)
                          </span>
                          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                            2,776 Organic Clicks (89% mobile)
                          </span>
                          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                            Avg. Position 2.3 (1.9 Mobile)
                          </span>
                          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                            839 Queries in Top 10
                          </span>
                        </div>
                        <p className="text-xs leading-5 text-[#0F172A] sm:text-sm sm:leading-6">
                          <strong>Page-1 Non-Branded Rankings:</strong> Top 5 for core medical college searches (Pos. 4.7) &amp; Page 1 for nursing and paramedical course queries.
                        </p>
                        <p className="text-[11px] font-medium text-slate-500">
                          Verified Google Search Console data · First 6 months of engagement
                        </p>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
                  <TrackedLink
                    href="/case-studies/sims-college"
                    eventName="case_study_click"
                    eventParams={{ project_name: 'SIMS College' }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    <span>Read SIMS College Case Study</span>
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </TrackedLink>
                </div>
              </article>

              {/* Case Study 2: Aspire Academy */}
              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-xs transition-colors hover:border-blue-300 sm:p-8">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                    <TrackedLink
                      href="/case-studies/aspire-academy"
                      eventName="case_study_click"
                      eventParams={{ project_name: 'Aspire Academy' }}
                      className="hover:text-[#2563EB]"
                    >
                      Sports &amp; Defence Academy
                    </TrackedLink>
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-[#0F172A]">
                      Aspire Academy · Coaching
                    </span>
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      97/100 Mobile Speed
                    </span>
                  </div>

                  <dl className="mt-5 space-y-4">
                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        The Challenge
                      </dt>
                      <dd className="mt-1 text-sm leading-6 text-[#475569]">
                        Local parents couldn&apos;t find the academy when searching for coaching programs nearby.
                      </dd>
                    </div>

                    <div className="rounded-xl border border-blue-200 bg-white p-4">
                      <dt className="text-xs font-bold uppercase tracking-wider text-blue-700">
                        The Result
                      </dt>
                      <dd className="mt-2.5 flex flex-wrap gap-2">
                        <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                          20+ Direct Google Calls
                        </span>
                        <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                          20+ Website Enquiries
                        </span>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
                  <TrackedLink
                    href="/case-studies/aspire-academy"
                    eventName="case_study_click"
                    eventParams={{ project_name: 'Aspire Academy' }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    <span>Read Aspire Academy Case Study</span>
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </TrackedLink>
                </div>
              </article>

              {/* Case Study 3: Higher Education Campus ERP */}
              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-xs transition-colors hover:border-blue-300 sm:p-8">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                    <TrackedLink
                      href="/case-studies/college-portal"
                      eventName="case_study_click"
                      eventParams={{ project_name: 'College Portal' }}
                      className="hover:text-[#2563EB]"
                    >
                      University &amp; College ERP Portal
                    </TrackedLink>
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-[#0F172A]">
                      Higher Education ERP
                    </span>
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      NEP 2020 &amp; NAAC
                    </span>
                  </div>

                  <dl className="mt-5 space-y-4">
                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        The Challenge
                      </dt>
                      <dd className="mt-1 text-sm leading-6 text-[#475569]">
                        Disconnected systems for admissions, faculty operations, examinations, and compliance reporting.
                      </dd>
                    </div>

                    <div className="rounded-xl border border-blue-200 bg-white p-4">
                      <dt className="text-xs font-bold uppercase tracking-wider text-blue-700">
                        The Solution
                      </dt>
                      <dd className="mt-2.5 space-y-2">
                        <div className="flex flex-wrap gap-2">
                          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                            Next.js + PostgreSQL
                          </span>
                          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                            Unified Campus Portal
                          </span>
                        </div>
                        <p className="text-xs leading-5 text-[#0F172A] sm:text-sm sm:leading-6">
                          Connected course pathways, student lifecycle management, and continuous NAAC workflows.
                        </p>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                  <TrackedLink
                    href="/case-studies/college-portal"
                    eventName="case_study_click"
                    eventParams={{ project_name: 'College Portal' }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    <span>Read College Portal Case Study</span>
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </TrackedLink>
                </div>
              </article>
            </div>

            <div className="mt-8 text-center">
              <TrackedLink
                href="/work"
                eventName="case_study_click"
                eventParams={{ project_name: 'view_all_work' }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#2563EB]"
              >
                <span>View all deployed work &amp; case studies</span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </TrackedLink>
            </div>
          </div>
        </section>

        {/* 5. How It Works + No-Lock-In Promise (Dark Navy #0B1B34 Band) */}
        <section
          id="how-it-works"
          aria-labelledby="how-it-works-heading"
          className="relative scroll-mt-20 overflow-hidden bg-[#0B1B34] py-16 text-white sm:py-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(30,58,138,0.35),transparent_65%)]"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2
                id="how-it-works-heading"
                className="font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl"
              >
                Simple, Transparent, and Built Around Your Revenue
              </h2>
              <span className="mt-4 inline-flex items-center rounded-full border border-[#38BDF8]/30 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#38BDF8]">
                How It Works
              </span>
            </div>

            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {processSteps.map(({ step, title, description }) => (
                <li
                  key={step}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs transition-colors hover:border-[#38BDF8]/40 sm:p-7"
                >
                  <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                    {title}
                  </h3>
                  <span className="mt-1.5 inline-block font-mono text-sm font-bold text-[#38BDF8]">
                    Step {step}
                  </span>
                  <p className="mt-2.5 text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
                    {description}
                  </p>
                </li>
              ))}
            </ol>

            {/* Centered Our No-Lock-In Promise Callout Banner */}
            <div className="mx-auto mt-10 max-w-4xl rounded-2xl border border-[#38BDF8]/50 bg-[#0F172A]/85 p-6 text-center shadow-lg shadow-blue-950/30 sm:p-8">
              <h3 className="font-display text-lg font-semibold leading-relaxed text-white sm:text-xl">
                We don&apos;t trap you in 12-month contracts. We earn your business every month with transparent reporting and measurable progress.
              </h3>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1B34]">
                <ShieldCheck aria-hidden="true" className="size-3.5" />
                Our No-Lock-In Promise
              </div>
            </div>
          </div>
        </section>

        {/* 6. Final CTA Lead Magnet (#F8FAFC, id="audit-form") */}
        <section
          id="audit-form"
          aria-labelledby="audit-form-heading"
          className="scroll-mt-20 bg-[#F8FAFC] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2
                id="audit-form-heading"
                className="font-display text-2xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl"
              >
                Find Out If ChatGPT &amp; Google Recommend Your Competitors Over You.
              </h2>
              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                <TrendingUp aria-hidden="true" className="size-3.5" />
                Free 3-Minute Video Audit
              </span>
              <p className="mt-4 text-base leading-7 text-[#475569] sm:text-lg sm:leading-8">
                Enter your website below. Within 24 hours, I’ll personally send you a free 3-minute video audit showing your exact AI &amp; Technical SEO gaps—and how to fix them.
              </p>
            </div>

            <div className="mx-auto mt-8 max-w-xl">
              <AuditRequestForm />
            </div>

            <div className="mt-8 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/35 bg-[#0B1B34]/95 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#38BDF8] shadow-sm backdrop-blur-md">
                <Sparkles aria-hidden="true" className="size-3.5 shrink-0" />
                Engineering-Led Technical SEO, AEO &amp; Next.js Studio
              </span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
