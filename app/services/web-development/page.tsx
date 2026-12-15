import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Layers3,
  MessageSquare,
  Phone,
  Zap,
} from 'lucide-react';
import PageContainer from '@/components/PageContainer';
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

      <PageContainer>
        {/* Hero */}
        <section className="text-left">
          <nav aria-label="Breadcrumbs" className="mb-2 flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#10A5B5]">Home</Link>
            <span>/</span>
            <span className="font-semibold text-[#0F2D54]">Next.js Web Development</span>
          </nav>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#10A5B5]/30 bg-[#10A5B5]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0d8592]">
            Fixed-Scope Delivery · Dehradun, India &amp; Global
          </div>
          <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F2D54] sm:text-4xl lg:text-5xl">
            Replace Slow WordPress Templates With Conversion-Engineered Next.js Websites
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Software Lab builds sub-second Next.js and React web applications deployed on Vercel—engineered for mobile Core Web Vitals, clean technical SEO, and measurable lead capture, paired natively with{' '}
            <Link href="/services/seo-digital-marketing" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              technical SEO &amp; Google Ads retainers
            </Link>{' '}
            and{' '}
            <Link href="/services/web-analytics-tracking" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              GA4, GTM &amp; Meta CAPI conversion tracking
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              href="/contact?service=web-development"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2D54] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#143e74] sm:text-sm"
            >
              Request Free 15-Min Website Audit <ArrowRight className="size-3.5" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2D54] transition-colors hover:border-[#10A5B5] sm:text-sm"
            >
              See Deployed Builds
            </Link>
          </div>
        </section>

        {/* Two Productized Engagement Tiers */}
        <section
          aria-labelledby="webdev-tiers-heading"
          className="my-6"
        >
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0d8592]">
              Productized Engagement Tiers
            </p>
            <h2 id="webdev-tiers-heading" className="mt-1 font-display text-xl font-bold text-[#0F2D54] sm:text-2xl">
              Fixed-Scope Next.js Builds Built Around Lead Velocity
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Tier 1 */}
            <article className="flex flex-col justify-between rounded-xl border-2 border-[#10A5B5]/50 bg-white p-5 shadow-xs transition-all hover:border-[#10A5B5] hover:shadow-md sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10A5B5]/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0d8592]">
                    <Zap className="size-3.5" />
                    Tier 1 · Fixed-Scope Project
                  </span>
                  <span className="text-xs font-semibold text-[#0F2D54]">Lead-Gen Rebuild</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0F2D54] sm:text-xl">
                  Speed &amp; Conversion Rebuild
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Ideal for B2B companies, colleges, clinics, and service brands migrating off sluggish WordPress or legacy HTML sites onto Vercel Edge.
                </p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700 sm:text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Custom Next.js App Router + Tailwind CSS frontend</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>WebP asset compression &amp; sub-second mobile Core Web Vitals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Semantic SEO routing, 301 redirect map &amp; JSON-LD schema</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Mobile-first lead capture forms &amp; GA4/GTM event setup</span>
                  </li>
                </ul>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100">
                <Link
                  href="/contact?service=web-development"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D54] hover:text-[#0d8592] sm:text-sm"
                >
                  Scope a Speed &amp; Conversion Rebuild <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </article>

            {/* Tier 2 */}
            <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#0F2D54]/50 hover:shadow-md sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F2D54]/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0F2D54]">
                    <Layers3 className="size-3.5" />
                    Tier 2 · Full-Stack System
                  </span>
                  <span className="text-xs font-semibold text-slate-600">Custom Platform</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0F2D54] sm:text-xl">
                  Custom Web App / Portal Build
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Full-stack TypeScript, PostgreSQL/Prisma, and Next.js platforms tailored to institutional admissions, student/parent portals, or internal business workflows.
                </p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700 sm:text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Full-stack TypeScript, Next.js API routes &amp; PostgreSQL / Prisma</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Role-based dashboards, admissions workflows &amp; CRM webhooks</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Custom API integrations (WhatsApp, payment gateways, ERP sync)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Zero-bloat architecture with full source-code ownership</span>
                  </li>
                </ul>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <Link
                  href="/contact?service=web-development"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D54] hover:text-[#0d8592] sm:text-sm"
                >
                  Scope a Custom Web App <ArrowRight className="size-3.5" />
                </Link>
                <Link
                  href="/services/custom-software-erp"
                  className="text-xs font-medium text-slate-600 hover:text-[#0F2D54]"
                >
                  Explore ERP &amp; SaaS Builds →
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* Mid-Page Audit CTA */}
        <section
          aria-label="Free Website Speed Audit"
          className="my-6 rounded-xl border-2 border-[#10A5B5]/40 bg-gradient-to-br from-[#0F2D54] to-[#0A1729] p-5 text-white shadow-sm sm:p-6"
        >
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#8de4e9]">
                Free 15-Minute Website Audit
              </p>
              <p className="mt-1 font-display text-lg font-bold sm:text-xl">
                Want to know why your current website is leaking mobile leads?
              </p>
              <p className="mt-1 max-w-2xl text-xs text-slate-200 sm:text-sm">
                We will review your Core Web Vitals, WordPress/plugin overhead, mobile inquiry friction, and Next.js migration roadmap live in 15 minutes.
              </p>
            </div>
            <Link
              href="/contact?service=web-development"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#10A5B5] px-4 py-2.5 text-xs font-semibold text-[#082c19] transition-colors hover:bg-[#19b7c8] sm:text-sm"
            >
              Book 15-Min Website Audit <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </section>

        {/* Proof Block */}
        <section
          aria-labelledby="webdev-proof-heading"
          className="my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#10A5B5]/30 bg-[#10A5B5]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0d8592]">
                <Code2 className="size-3.5" />
                Production Proof
              </div>
              <h2
                id="webdev-proof-heading"
                className="mt-3 font-display text-xl font-bold tracking-tight text-[#0F2D54] sm:text-2xl"
              >
                Real Delivered Next.js Platforms &amp; Lead Funnels
              </h2>
            </div>
            <Link href="/work" className="text-xs font-semibold text-[#0F2D54] hover:text-[#0d8592] sm:text-sm">
              View all case studies →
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
                Modular Next.js App Router platform featuring dedicated clinical &amp; lab galleries, semantic internal linking across 12 nursing and paramedical programs, and 30-second quick-apply inquiry pathways.
              </p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold">
                <Link href="/case-studies/sims-college" className="text-[#0F2D54] hover:text-[#0d8592]">
                  Read Case Study →
                </Link>
                <Link href="/blog/wordpress-to-nextjs-migration-for-lead-generation" className="text-[#0d8592] hover:underline">
                  Migration Architecture Guide
                </Link>
              </div>
            </article>

            <article className="rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <h3 className="font-display text-base font-bold text-[#0F2D54]">
                Mahadevi College of Pharmacy
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Custom Next.js course showcase and structured lead funnel engineered to route prospective pharmacy applicants cleanly from mobile search and ad clicks into counselor callbacks.
              </p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold">
                <Link href="/work" className="text-[#0F2D54] hover:text-[#0d8592]">
                  See Portfolio Overview →
                </Link>
                <Link href="/contact?service=web-development" className="text-[#0d8592] hover:underline">
                  Request Similar Build
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* 7-Step Engineering Workflow (migrated from homepage) */}
        <section aria-labelledby="webdev-process-heading" className="my-6">
          <div className="mb-5 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0d8592]">How We Work</p>
            <h2 id="webdev-process-heading" className="mt-1 font-display text-xl font-bold text-[#0F2D54] sm:text-2xl">
              From First Discussion to Ongoing Support
            </h2>
          </div>
          <ProcessTimeline steps={homepageProcessSteps} />
        </section>

        {/* Cross-Links & FAQs */}
        <section aria-labelledby="webdev-faq-heading" className="my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <h2 id="webdev-faq-heading" className="mb-4 font-display text-xl font-bold text-[#0F2D54] sm:text-2xl">
            Next.js Web Development FAQs
          </h2>
          <FAQAccordion faqs={webDevFaqs} />
          <p className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-600 sm:text-sm">
            Pair your Next.js build with{' '}
            <Link href="/services/seo-digital-marketing" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-2 hover:text-[#0d8592]">
              technical SEO &amp; Google Ads retainers
            </Link>{' '}
            and{' '}
            <Link href="/services/web-analytics-tracking" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-2 hover:text-[#0d8592]">
              GA4, GTM &amp; Meta CAPI conversion tracking
            </Link>
            .
          </p>
        </section>

        {/* Bottom CTA Banner */}
        <section className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-base font-bold text-[#0F2D54] sm:text-lg">
                Ready for a sub-second Next.js website built to convert?
              </p>
              <p className="text-xs text-slate-600 sm:text-sm">
                Request a free 15-minute website audit or fixed-scope migration estimate.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/contact?service=web-development"
                className="inline-flex items-center justify-center rounded-md bg-[#0F2D54] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#143e74] sm:text-sm"
              >
                Free 15-Min Website Audit <ArrowRight className="ml-1.5 size-3.5" />
              </Link>
              <a
                href="https://wa.me/919870871386?text=Hello%20Software%20Lab,%20I%20would%20like%20a%20Next.js%20website%20audit."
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
