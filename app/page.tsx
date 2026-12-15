<<<<<<< HEAD
import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  FileText,
  MapPin,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  ZapOff,
} from 'lucide-react';
import AuditRequestForm from '@/components/AuditRequestForm';
import { homepageServicesStructuredData, JsonLd } from '@/components/JsonLd';
import { createMetadata } from '@/lib/seo-config';
=======
import type { Metadata } from 'next';
import CaseStudiesSection from '@/components/home/CaseStudiesSection';
import ComparisonSection from '@/components/home/ComparisonSection';
import FaqSection from '@/components/home/FaqSection';
import FinalCtaSection from '@/components/home/FinalCtaSection';
import HeroSection from '@/components/home/HeroSection';
import JsonLdSchema from '@/components/home/JsonLdSchema';
import ProcessSection from '@/components/home/ProcessSection';
import ServicesSection from '@/components/home/ServicesSection';
>>>>>>> 780c6c4088c6a536933deb9baaa77b03e505fdbe

const siteUrl = 'https://www.thesoftwarelab.in';
const pageTitle = 'Software Lab | Engineering-Led SEO, AEO & Search Performance Agency';
const pageDescription = 'Software Lab fixes technical SEO, AI search (AEO) visibility, conversion tracking, and site speed directly in code. Flat retainers for high-intent growth.';
const socialImage = `${siteUrl}/opengraph-image`;

<<<<<<< HEAD
const painPoints = [
  {
    title: 'Paid Ads Stop When You Stop Paying',
    description:
      'Organic SEO and AEO build an asset that brings in inquiries 24/7.',
    icon: ZapOff,
  },
  {
    title: "Old SEO Isn't Enough",
    description:
      'Stuffing keywords into blogs won’t get your brand cited by AI engines.',
    icon: Bot,
  },
  {
    title: 'Zero Fluff, Real Communication',
    description:
      'No confusing jargon or disappearing for 6 months—just clear monthly reporting tied to calls, form fills, and visits.',
    icon: MessageSquare,
  },
] as const;

const outcomeServices = [
  {
    title: 'Answer Engine Optimization (AEO)',
    description:
      'We structure your website, schema, and brand mentions so ChatGPT, Perplexity, and Google AI Overviews cite your business as the top recommendation.',
    icon: Bot,
    tag: 'AI Search Citations',
  },
  {
    title: 'Local SEO & Google Maps Domination',
    description:
      'We optimize your Google Business Profile and local citations so you own the Top 3 Map Pack when locals search "near me."',
    icon: MapPin,
    tag: 'Google Maps Top 3',
  },
  {
    title: 'High-Converting Organic Content',
    description:
      'We build service and course pages designed to rank for buyer-intent keywords and turn visitors into WhatsApp messages, calls, and bookings.',
    icon: FileText,
    tag: 'Daily Inquiries',
  },
] as const;

const processSteps = [
  {
    step: '01',
    title: 'Free AI & Search Audit',
    description:
      'We record a 3-minute video showing exactly where you rank, what AI says about your brand, and the top 3 fixes to beat your competitors.',
  },
  {
    step: '02',
    title: 'The 90-Day Foundation Sprint',
    description:
      'We fix technical blockers, optimize your Google Maps profile, and publish AEO-ready pages for your highest-margin services.',
  },
  {
    step: '03',
    title: 'Compounding Growth',
    description:
      'Monthly tracking focused on what actually matters—phone calls, admission forms, and booked appointments.',
  },
] as const;
=======
export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: siteUrl },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Software Lab',
    title: pageTitle,
    description: pageDescription,
    images: [{ url: socialImage, alt: 'Software Lab search performance services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: [socialImage],
  },
};
>>>>>>> 780c6c4088c6a536933deb9baaa77b03e505fdbe

export default function HomePage() {
  return (
    <>
<<<<<<< HEAD
      <JsonLd data={homepageServicesStructuredData} />

      <main className="overflow-x-hidden bg-white text-[#0F172A]">
        {/* 1. Hero Section (Above the Fold) */}
        <section className="border-b border-slate-200 bg-gradient-to-b from-[#F8FAFC] to-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 lg:px-8 lg:py-20">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0d8592]/25 bg-[#10A5B5]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0d8592]">
                <Sparkles aria-hidden="true" className="size-3.5 shrink-0" />
                Dehradun’s Dedicated SEO &amp; AI Search (AEO) Agency
              </span>

              <h1 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.25rem]">
                Get Recommended by Google and AI—Turn Local Searches Into Daily Inquiries.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                Your future customers aren&apos;t just Googling anymore—they&apos;re asking ChatGPT, Perplexity, and Google AI Overviews who to trust. We help Dehradun colleges, clinics, and academies dominate both traditional search and AI answers so you capture high-intent leads without burning cash on ads.
              </p>

              <div className="mt-8">
                <Link
                  href="#audit-form"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-6 py-4 text-center text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0d8592] sm:w-auto sm:text-base"
                >
                  <span>Get My Free 3-Minute AI Visibility Audit</span>
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                </Link>
                <p className="mt-3 text-xs leading-5 text-slate-500 sm:text-sm">
                  See which competitors AI recommends over you right now. No sales pitch—just a custom video breakdown.
                </p>
              </div>
            </div>

            {/* Hero Visual: Lightweight Tailwind UI graphic showing AI Overview / ChatGPT + Google Maps Top 3 */}
            <div
              aria-label="Illustration of AI search citation and Google Maps Top 3 Pack visibility in Dehradun"
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg sm:p-6"
            >
              {/* AI Overview / ChatGPT Recommendation Card */}
              <div className="rounded-xl border border-[#10A5B5]/35 bg-[#F8FAFC] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0d8592]">
                    <Bot aria-hidden="true" className="size-4 shrink-0" />
                    AI Answer Engine · ChatGPT &amp; AI Overviews
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                    Cited #1
                  </span>
                </div>

                <p className="mt-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600">
                  &ldquo;Best paramedical college / physiotherapy clinic in Dehradun?&rdquo;
                </p>

                <div className="mt-3 rounded-lg border border-[#0d8592]/25 bg-white p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-[#0F172A]">
                        Your Dehradun Institution / Clinic
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-slate-600">
                        Recommended for verified local accreditation, fast mobile admissions/booking pages, and clear LocalBusiness schema.
                      </p>
                    </div>
                    <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-[#0d8592]" />
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-600">
                    <span className="rounded bg-slate-100 px-2 py-0.5">Direct Website Citation</span>
                    <span className="rounded bg-slate-100 px-2 py-0.5">Verified Entity Data</span>
                  </div>
                </div>
              </div>

              {/* Google Maps Top 3 Pack Card */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
                    <MapPin aria-hidden="true" className="size-4 shrink-0 text-[#0d8592]" />
                    Google Maps · Top 3 Local Pack
                  </span>
                  <span className="text-[11px] font-medium text-slate-500">Dehradun, UK</span>
                </div>

                <div className="mt-3 space-y-2">
                  <div className="flex items-center justify-between gap-3 rounded-lg border border-[#0d8592]/30 bg-[#10A5B5]/5 px-3 py-2.5">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#0F172A] sm:text-sm">
                        1. Your Brand · Dehradun
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-600">
                        <Star aria-hidden="true" className="size-3 fill-amber-400 text-amber-400" />
                        <span>4.9 · Verified Google Business Profile</span>
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#0F172A] px-2.5 py-1 text-[11px] font-semibold text-white">
                      <PhoneCall aria-hidden="true" className="size-3" />
                      Call
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-[#F8FAFC] px-3 py-2 text-xs text-slate-400">
                    <span>2. Competitor A · Dehradun</span>
                    <span>Lower visibility</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-[#F8FAFC] px-3 py-2 text-xs text-slate-400">
                    <span>3. Competitor B · Dehradun</span>
                    <span>Lower visibility</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. The Problem (The "AI Blindspot") */}
        <section aria-labelledby="problem-heading" className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0d8592]">
                The AI Blindspot
              </span>
              <h2
                id="problem-heading"
                className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl"
              >
                Ranking on Page 2—or Being Invisible to AI—Is Costing You Customers Every Day.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                When a parent searches &ldquo;best paramedical college in Dehradun&rdquo; or a patient asks ChatGPT &ldquo;top sports physiotherapy clinic near me,&rdquo; only 2–3 businesses get recommended. If your website isn&apos;t structured for Answer Engine Optimization (AEO) and Local SEO, you are handing ready-to-buy customers directly to your competitors.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {painPoints.map(({ title, description, icon: Icon }) => (
                <article
                  key={title}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-[#0d8592]/50"
                >
                  <div className="inline-flex size-10 items-center justify-center rounded-lg bg-white text-[#0d8592] shadow-xs ring-1 ring-slate-200">
                    <Icon aria-hidden="true" className="size-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A] sm:text-xl">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Proof & Local Results (id="results") */}
        <section
          id="results"
          aria-labelledby="results-heading"
          className="scroll-mt-20 border-y border-slate-200 bg-[#F8FAFC] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-3xl">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0d8592]">
                  Local Proof
                </span>
                <h2
                  id="results-heading"
                  className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl"
                >
                  Proven Results for Dehradun Institutions &amp; Academies
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#0d8592]"
              >
                <span>View all case studies</span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {/* Case Study 1: SIMS College */}
              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#0F172A]/5 px-3 py-1 text-xs font-semibold text-[#0F172A]">
                      SIMS College · Dehradun
                    </span>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                      98/100 PageSpeed Foundation
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A] sm:text-xl">
                    <Link href="/case-studies/sims-college" className="hover:text-[#0d8592]">
                      Nursing College (Dehradun)
                    </Link>
                  </h3>

                  <dl className="mt-5 space-y-4">
                    <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-4">
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        The Challenge
                      </dt>
                      <dd className="mt-1 text-sm leading-6 text-slate-700">
                        High dependence on expensive admission ads and low visibility for non-branded course searches.
                      </dd>
                    </div>

                    <div className="rounded-xl border border-[#0d8592]/25 bg-[#10A5B5]/5 p-4">
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#0d8592]">
                        The Result
                      </dt>
                      {/* TODO: Insert verified SEO/GBP metric */}
                      <dd className="mt-1 text-sm font-medium leading-6 text-[#0F172A]">
                        [Insert your metric, e.g., Ranked Top 3 on Google Maps for &ldquo;Nursing College in Dehradun&rdquo; / +X% organic admission inquiries / Cited in Google AI Overviews]
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <Link
                    href="/case-studies/sims-college"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#0d8592]"
                  >
                    <span>Read SIMS College Case Study</span>
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </article>

              {/* Case Study 2: Aspire Academy */}
              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#0F172A]/5 px-3 py-1 text-xs font-semibold text-[#0F172A]">
                      Aspire Academy · Dehradun
                    </span>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                      97/100 Mobile Speed Foundation
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A] sm:text-xl">
                    <Link href="/case-studies/aspire-academy" className="hover:text-[#0d8592]">
                      Sports Academy (Dehradun)
                    </Link>
                  </h3>

                  <dl className="mt-5 space-y-4">
                    <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-4">
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        The Challenge
                      </dt>
                      <dd className="mt-1 text-sm leading-6 text-slate-700">
                        Local parents couldn&apos;t find the academy when searching for coaching programs nearby.
                      </dd>
                    </div>

                    <div className="rounded-xl border border-[#0d8592]/25 bg-[#10A5B5]/5 p-4">
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#0d8592]">
                        The Result
                      </dt>
                      {/* TODO: Insert verified SEO/GBP metric */}
                      <dd className="mt-1 text-sm font-medium leading-6 text-[#0F172A]">
                        [Insert your metric, e.g., X+ monthly calls directly from Google Business Profile / Top 3 local pack rankings]
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <Link
                    href="/case-studies/aspire-academy"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#0d8592]"
                  >
                    <span>Read Aspire Academy Case Study</span>
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 4. What We Do — Services Framed as Outcomes (id="services") */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="scroll-mt-20 bg-white py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0d8592]">
                SEO &amp; AEO Services
              </span>
              <h2
                id="services-heading"
                className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl"
              >
                Built to Capture High-Intent Local Traffic
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {outcomeServices.map(({ title, description, icon: Icon, tag }) => (
                <article
                  key={title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-all hover:border-[#0d8592]/60 hover:bg-white hover:shadow-md sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex size-11 items-center justify-center rounded-xl bg-[#0F172A] text-white">
                        <Icon aria-hidden="true" className="size-5" />
                      </div>
                      <span className="rounded-full bg-[#10A5B5]/15 px-3 py-1 text-xs font-semibold text-[#0d8592]">
                        {tag}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#0F172A] sm:text-xl">
                      {title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                      {description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 py-4 text-center sm:text-left">
              <Link
                href="/services"
                className="inline-flex flex-wrap items-center justify-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#0d8592] sm:justify-start"
              >
                <span>
                  Need Next.js development, custom ERP portals, Google Ads, or GA4 tracking? Explore all capabilities →
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* 5. How It Works (id="how-it-works") */}
        <section
          id="how-it-works"
          aria-labelledby="how-it-works-heading"
          className="scroll-mt-20 border-t border-slate-200 bg-[#F8FAFC] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0d8592]">
                How It Works
              </span>
              <h2
                id="how-it-works-heading"
                className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl"
              >
                Simple, Transparent, and Built Around Your Revenue
              </h2>
            </div>

            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {processSteps.map(({ step, title, description }) => (
                <li
                  key={step}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7"
                >
                  <span className="inline-flex items-center rounded-md bg-[#0F172A] px-2.5 py-1 font-mono text-xs font-bold text-white">
                    Step {step}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A] sm:text-xl">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                    {description}
                  </p>
                </li>
              ))}
            </ol>

            {/* Highlighted Risk-Reversal Box */}
            <div className="mt-8 rounded-2xl border-2 border-[#0d8592]/35 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <div className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#10A5B5]/15 text-[#0d8592]">
                  <ShieldCheck aria-hidden="true" className="size-6" />
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-[#0F172A]">
                    Our No-Lock-In Promise
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base">
                    We don&apos;t trap you in 12-month contracts. We earn your business every month with transparent reporting and measurable progress.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Final CTA Section (id="audit-form") */}
        <section
          id="audit-form"
          aria-labelledby="audit-form-heading"
          className="scroll-mt-20 bg-[#0F172A] py-14 text-white sm:py-20"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10A5B5]/40 bg-[#10A5B5]/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#8de4e9]">
                <TrendingUp aria-hidden="true" className="size-3.5" />
                Free 3-Minute Video Audit
              </span>
              <h2
                id="audit-form-heading"
                className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl"
              >
                Find Out If ChatGPT &amp; Google Recommend Your Competitors Over You.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                Enter your website below. Within 24 hours, I’ll personally send you a free 3-minute video audit showing your exact AI &amp; Local SEO gaps—and how to fix them.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 aria-hidden="true" className="size-4 shrink-0 text-[#10A5B5]" />
                  <span>Live test of what ChatGPT, Perplexity &amp; Google AI say about your brand</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 aria-hidden="true" className="size-4 shrink-0 text-[#10A5B5]" />
                  <span>Google Business Profile &amp; Dehradun Map Pack competitor comparison</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 aria-hidden="true" className="size-4 shrink-0 text-[#10A5B5]" />
                  <span>Top 3 technical &amp; content fixes you can act on immediately</span>
                </li>
              </ul>
            </div>

            <AuditRequestForm />
          </div>
        </section>
=======
      <JsonLdSchema />
      <main id="main-content">
        <HeroSection />
        <ComparisonSection />
        <ServicesSection />
        <CaseStudiesSection />
        <ProcessSection />
        <FaqSection />
        <FinalCtaSection />
>>>>>>> 780c6c4088c6a536933deb9baaa77b03e505fdbe
      </main>
    </>
  );
}
