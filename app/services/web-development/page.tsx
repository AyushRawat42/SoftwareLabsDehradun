import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Code2, ExternalLink, Layers3, Zap } from 'lucide-react';
import AiSummary from '@/components/AiSummary';
import AuditCtaBand from '@/components/ui/AuditCtaBand';
import InnerPageHero from '@/components/ui/InnerPageHero';
import SectionBadge from '@/components/ui/SectionBadge';
import FAQAccordion from '@/components/FAQAccordion';
import ProcessTimeline from '@/components/ProcessTimeline';
import { homepageProcessSteps } from '@/lib/homepage-content';
import {
  BreadcrumbJsonLd,
  createFAQStructuredData,
  createServiceStructuredData,
  JsonLd,
} from '@/components/JsonLd';
import { createMetadata } from '@/lib/seo-config';

export const metadata = createMetadata('/services/web-development');

const webDevFaqs = [
  {
    question: 'Why migrate from a WordPress template to Next.js on Vercel?',
    answer:
      'Bloated WordPress themes and plugins slow down mobile Core Web Vitals and inflate paid-ad bounce rates. A custom Next.js App Router rebuild delivers sub-second edge rendering, clean semantic URLs, deterministic canonicals, and higher form conversion rates.',
  },
  {
    question: 'How do your fixed-scope website projects work?',
    answer:
      'Every Speed & Conversion Rebuild or Custom Web App Build begins with a fixed-scope proposal covering exact deliverables, URL redirect mapping, WebP media compression, GA4/GTM event parity, and launch milestones—no hidden hourly overruns.',
  },
  {
    question: 'Will migrating our existing site hurt Google rankings?',
    answer:
      'No. We audit your indexed URLs in Google Search Console before building and map 1-to-1 permanent 301 redirects in next.config.ts so existing search equity and backlinks transfer cleanly.',
  },
  {
    question: 'Can you connect our new Next.js website to SEO and conversion tracking?',
    answer:
      'Yes. Every Next.js build includes technical SEO foundations and clean dataLayer hooks ready for our GA4, GTM, and Meta CAPI conversion tracking setup as well as ongoing SEO retainers.',
  },
];

export default function WebDevelopmentPage() {
  const serviceJsonLd = createServiceStructuredData({
    name: 'Next.js Web Development & Fast Lead-Gen Websites',
    serviceType: 'Next.js Web Application Development & WordPress Migration',
    description:
      'Custom Next.js and React websites built for sub-second mobile speed, technical SEO, and higher lead conversions. Based in Dehradun, serving India & global clients.',
    path: '/services/web-development',
  });

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Web Development', path: '/services/web-development' },
  ];

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={createFAQStructuredData(webDevFaqs)} />
      <BreadcrumbJsonLd items={breadcrumbs} />

      <main className="overflow-x-clip bg-white text-[#0F172A]">
        <InnerPageHero
          title="Replace Slow WordPress Templates With Conversion-Engineered Next.js Websites"
          description="Software Lab builds sub-second Next.js and React web applications deployed on Vercel—engineered for mobile Core Web Vitals, clean technical SEO, and measurable lead capture, paired natively with technical SEO, Google Ads, and GA4/GTM conversion tracking."
          primaryCta={{ label: 'Request Free 15-Min Website Audit', href: '/contact?service=web-development' }}
          secondaryCta={{ label: 'See Deployed Builds', href: '/work' }}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: 'Next.js Web Development' },
          ]}
        />

        {/* Quick Summary (SSR AEO Block) */}
        <div className="bg-white pt-10 sm:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AiSummary
              title="Next.js Web Development Overview"
              summary="Software Lab builds custom Next.js App Router websites and executes zero-downtime WordPress migrations for colleges, clinics, and B2B businesses in Dehradun and across India. Every build prioritizes sub-second mobile Core Web Vitals, clean JSON-LD schema, and higher inquiry conversion rates."
              bullets={[
                'Target Clients: Institutions, clinics, academies, and B2B brands leaving slow WordPress templates.',
                'Core Deliverables: Custom Next.js + Tailwind CSS UI, WebP optimization, 301 redirect mapping, and GA4/GTM hooks.',
                'Verified Performance: SIMS College achieved 98/100 PageSpeed and Aspire Academy achieved 97/100 mobile speed.',
                'How to Start: Request a Free SEO Audit or fixed-scope website rebuild consultation.',
              ]}
            />
          </div>
        </div>

        {/* Engagement Tiers */}
        <section aria-labelledby="webdev-tiers-heading" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionBadge>Productized Engagement Tiers</SectionBadge>
            <h2 id="webdev-tiers-heading" className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
              Fixed-Scope Next.js Builds Built Around Lead Velocity
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <article className="flex flex-col justify-between rounded-2xl border-2 border-blue-200 bg-[#F8FAFC] p-6 transition-colors hover:border-blue-400 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
                      <Zap className="size-3.5" />
                      Tier 1 · Fixed-Scope Project
                    </span>
                    <span className="text-xs font-semibold text-[#0F172A]">Lead-Gen Rebuild</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                    Speed &amp; Conversion Rebuild
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569] sm:text-base">
                    Ideal for B2B companies, colleges, clinics, and service brands migrating off sluggish WordPress or legacy HTML sites onto Vercel Edge.
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5 text-sm text-[#0F172A]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Custom Next.js App Router + Tailwind CSS frontend</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>WebP asset compression &amp; sub-second mobile Core Web Vitals</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Semantic SEO routing, 301 redirect map &amp; JSON-LD schema</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Mobile-first lead capture forms &amp; GA4/GTM event setup</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
                  <Link
                    href="/contact?service=web-development"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    <span>Scope a Speed &amp; Conversion Rebuild</span>
                    <ArrowUpRight className="size-4" />
                  </Link>
                  <Link
                    href="/blog/wordpress-to-nextjs-migration-services-guide"
                    className="text-xs font-semibold text-[#475569] hover:text-[#2563EB]"
                  >
                    Read our technical WordPress to Next.js migration services guide →
                  </Link>
                </div>
              </article>

              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors hover:border-blue-300 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                      <Layers3 className="size-3.5 text-[#2563EB]" />
                      Tier 2 · Full-Stack System
                    </span>
                    <span className="text-xs font-semibold text-[#475569]">Custom Platform</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                    Custom Web App / Portal Build
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569] sm:text-base">
                    Full-stack TypeScript, PostgreSQL/Prisma, and Next.js platforms tailored to institutional admissions, student/parent portals, or internal business workflows.
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5 text-sm text-[#0F172A]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Full-stack TypeScript, Next.js API routes &amp; PostgreSQL / Prisma</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Role-based dashboards, admissions workflows &amp; CRM webhooks</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Custom API integrations (WhatsApp, payment gateways, ERP sync)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Zero-bloat architecture with full source-code ownership</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
                  <Link
                    href="/contact?service=web-development"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    <span>Scope a Custom Web App</span>
                    <ArrowUpRight className="size-4" />
                  </Link>
                  <Link
                    href="/services/custom-software-erp"
                    className="text-xs font-semibold text-[#475569] hover:text-[#2563EB]"
                  >
                    Explore ERP &amp; SaaS Builds →
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Production Proof */}
        <section aria-labelledby="webdev-proof-heading" className="border-y border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <SectionBadge>
                  <Code2 className="size-3.5" />
                  Production Proof
                </SectionBadge>
                <h2 id="webdev-proof-heading" className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                  Real Delivered Next.js Platforms &amp; Lead Funnels
                </h2>
              </div>
              <Link href="/work" className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]">
                <span>View all case studies</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    <Link href="/case-studies/sims-college" className="hover:text-[#2563EB]">
                      Sushila Institute of Medical Sciences (SIMS)
                    </Link>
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
                  Modular Next.js App Router platform featuring dedicated clinical &amp; lab galleries, semantic internal linking across 12 nursing and paramedical programs, and 30-second quick-apply inquiry pathways.
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold">
                  <Link href="/case-studies/sims-college" className="text-[#2563EB] hover:text-[#1D4ED8]">
                    Read Case Study →
                  </Link>
                  <Link href="/blog/wordpress-to-nextjs-migration-for-lead-generation" className="text-[#475569] hover:text-[#2563EB]">
                    Migration Architecture Guide →
                  </Link>
                </div>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  Mahadevi College of Pharmacy
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                  Custom Next.js course showcase and structured lead funnel engineered to route prospective pharmacy applicants cleanly from mobile search and ad clicks into counselor callbacks.
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold">
                  <Link href="/work" className="text-[#2563EB] hover:text-[#1D4ED8]">
                    See Portfolio Overview →
                  </Link>
                  <Link href="/contact?service=web-development" className="text-[#475569] hover:text-[#2563EB]">
                    Request Similar Build →
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 7-Step Engineering Workflow & FAQs */}
        <section aria-labelledby="webdev-process-heading" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            <div>
              <SectionBadge>How We Work</SectionBadge>
              <h2 id="webdev-process-heading" className="mb-6 mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                From First Discussion to Ongoing Support
              </h2>
              <ProcessTimeline steps={homepageProcessSteps} />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <SectionBadge>FAQs</SectionBadge>
              <h2 id="webdev-faq-heading" className="mb-6 mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Next.js Web Development FAQs
              </h2>
              <FAQAccordion faqs={webDevFaqs} />
              <p className="mt-6 border-t border-slate-200 pt-4 text-sm text-[#475569]">
                Pair your Next.js build with{' '}
                <Link href="/services/seo-digital-marketing" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                  technical SEO &amp; Google Ads retainers
                </Link>{' '}
                and{' '}
                <Link href="/services/web-analytics-tracking" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                  GA4, GTM &amp; Meta CAPI conversion tracking
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <AuditCtaBand
          badge="Free Website & AI Visibility Audit"
          title="Want to know why your current website is leaking mobile leads?"
          description="Request a free 3-minute AI Visibility audit or a fixed-scope Next.js migration roadmap."
          primaryLabel="Free SEO Audit"
          primaryHref="/#audit-form"
          secondaryLabel="Scope Web Migration"
          secondaryHref="/contact?service=web-development"
        />
      </main>
    </>
  );
}
