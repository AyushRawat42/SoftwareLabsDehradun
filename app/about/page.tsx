import Link from 'next/link';
import { ArrowRight, CheckCircle2, Compass, MessageSquare, Phone, ShieldCheck, Zap } from 'lucide-react';
import PageContainer from '@/components/PageContainer';
import FAQAccordion from '@/components/FAQAccordion';
import { BreadcrumbJsonLd, createFAQStructuredData, JsonLd, ORGANIZATION_ID } from '@/components/JsonLd';
import { createMetadata, SITE_URL } from '@/lib/seo-config';

export const metadata = createMetadata('/about');

const aboutFaqs = [
  {
    question: 'Where is The Software Lab based?',
    answer: 'The Software Lab is based in Dehradun, Uttarakhand, India, and serves organizations across India.',
  },
  {
    question: 'What does The Software Lab do?',
    answer: 'The team works on websites, custom software, education portals, ERP and CRM workflows, SEO, paid search and analytics.',
  },
  {
    question: 'Which organizations does the team work with?',
    answer: 'The Software Lab works with educational institutions, schools, colleges, healthcare organizations and businesses.',
  },
];

const audience = [
  'Educational institutions',
  'Schools and colleges',
  'Healthcare organizations',
  'Small and medium businesses',
  'Growing enterprises',
] as const;

export default function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About The Software Lab', path: '/about' },
  ];

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'Founder-Led Next.js Engineering & Performance Marketing Studio',
    description:
      'Founder-led Next.js, TypeScript, GA4/GTM, and Meta CAPI studio in Dehradun building deployed institutional portals, custom ERPs, and B2B growth systems.',
    url: `${SITE_URL}/about`,
    publisher: {
      '@id': ORGANIZATION_ID,
    },
  };
  const faqSchema = createFAQStructuredData(aboutFaqs);

  return (
    <>
      <JsonLd data={aboutSchema} />
      <JsonLd data={faqSchema} />
      <BreadcrumbJsonLd items={breadcrumbs} />

      <PageContainer>
        {/* Header Section */}
        <section className="text-left">
          <nav aria-label="Breadcrumbs" className="mb-2 flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#10A5B5]">Home</Link>
            <span>/</span>
            <span className="font-semibold text-[#0F2D54]">About</span>
          </nav>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#10A5B5]/30 bg-[#10A5B5]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0d8592]">
            Founder-Led Engineering &amp; Growth · Dehradun, India &amp; Global
          </div>
          <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F2D54] sm:text-4xl lg:text-5xl">
            Founder-Led Next.js Engineering &amp; Performance Marketing
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            The Software Lab pairs senior Next.js and TypeScript software engineering with measurable performance marketing—spanning technical SEO, Google Ads, GA4/GTM, and Meta Conversions API—for real deployed institutional and B2B systems.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2D54] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#143e74] sm:text-sm"
            >
              Explore Deployed Work <ArrowRight className="size-3.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F2D54] transition-colors hover:border-[#10A5B5] sm:text-sm"
            >
              Book a Free 15-Min Audit
            </Link>
          </div>
        </section>

        {/* 3-Card Grid */}
        <section
          aria-label="Core Engineering Pillars"
          className="my-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {/* Card 1 */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-[#10A5B5]/60 hover:shadow-md sm:p-5">
            <div>
              <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-slate-100 text-[#10A5B5]">
                <Zap className="size-5" />
              </div>
              <h2 className="font-display text-base font-bold text-[#0F2D54] sm:text-lg">
                Solve the Real Problem
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                We begin by understanding user journeys, organizational workflows, and institutional goals before writing code, ensuring every project solves operational friction.
              </p>
            </div>
            <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>Deep requirements mapping</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>Zero template bloat</span>
              </li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-[#10A5B5]/60 hover:shadow-md sm:p-5">
            <div>
              <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-slate-100 text-[#10A5B5]">
                <Compass className="size-5" />
              </div>
              <h2 className="font-display text-base font-bold text-[#0F2D54] sm:text-lg">
                Dehradun Roots, Pan-India Reach
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Headquartered in{' '}
                <Link href="/dehradun" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-2 hover:text-[#0d8592]">
                  Dehradun, Uttarakhand
                </Link>
                , our engineering studio delivers Next.js web, ERP, and growth systems for academies, colleges, and enterprises across India and globally.
              </p>
            </div>
            <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>Direct engineer communication</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>On-time, phased delivery milestones</span>
              </li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-[#10A5B5]/60 hover:shadow-md sm:p-5 sm:col-span-2 lg:col-span-1">
            <div>
              <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-slate-100 text-[#10A5B5]">
                <ShieldCheck className="size-5" />
              </div>
              <h2 className="font-display text-base font-bold text-[#0F2D54] sm:text-lg">
                Durable Architecture &amp; Support
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                We write clean TypeScript, build with Next.js and Tailwind CSS, and maintain systems with regular security updates, automated backups, and guaranteed SLAs.
              </p>
            </div>
            <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>Enterprise code standards</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>Dedicated ongoing support</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Who is The Software Lab? + Who We Serve (migrated from homepage) */}
        <section
          aria-labelledby="who-is-software-lab-heading"
          className="my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-[#0d8592]">The Company</p>
          <h2 id="who-is-software-lab-heading" className="mt-2 font-display text-xl font-bold text-[#0F2D54] sm:text-2xl">
            Who is The Software Lab?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            The Software Lab is a founder-led SEO, AI Search (AEO), engineering, and performance marketing studio based in Dehradun, Uttarakhand, serving India and global remote clients. Alongside our flagship local SEO &amp; AEO growth retainers, our engineering team delivers{' '}
            <Link href="/services/web-development" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              WordPress to Next.js migration
            </Link>
            ,{' '}
            <Link href="/services/custom-software-erp" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              custom college and school ERP portals
            </Link>
            ,{' '}
            <Link href="/services/google-ads-management" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              Google Ads management
            </Link>
            , and{' '}
            <Link href="/industries/education-healthcare" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              admissions and patient-inquiry portals for education and healthcare
            </Link>
            .
          </p>
        </section>

        <section aria-labelledby="who-we-serve-heading" className="my-6 rounded-2xl bg-[#0F2D54] p-6 text-white sm:p-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-200">Who We Serve</p>
            <h2 id="who-we-serve-heading" className="mt-2 font-display text-xl font-bold sm:text-2xl">
              Technology for organizations with real operational needs
            </h2>
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {audience.map((item) => (
              <li key={item} className="flex items-start gap-2 rounded-lg border border-white/15 bg-white/5 p-4 text-sm leading-6">
                <span aria-hidden="true" className="mt-0.5 text-teal-200">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Technology Stack & Engineering Philosophy (SEO Block) */}
        <section
          aria-labelledby="tech-stack-philosophy-heading"
          className="my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#10A5B5]/30 bg-[#10A5B5]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0d8592]">
            Engineering Philosophy
          </div>
          <h2
            id="tech-stack-philosophy-heading"
            className="mt-3 font-display text-xl font-bold tracking-tight text-[#0F2D54] sm:text-2xl"
          >
            Our Technology Stack &amp; Engineering Philosophy
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Building scalable web apps, custom CRMs, and enterprise ERPs requires more than basic templates—it requires a durable engineering stack wired directly to attribution. From{' '}
            <Link href="/services/web-development" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              custom Next.js website development
            </Link>{' '}
            and{' '}
            <Link href="/services/custom-software-erp" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              custom college and school ERP portals
            </Link>{' '}
            to{' '}
            <Link href="/services/seo-digital-marketing" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              technical SEO and Google Ads retainers
            </Link>{' '}
            and{' '}
            <Link href="/services/web-analytics-tracking" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              GA4, GTM, and Meta CAPI conversion tracking setup
            </Link>
            , every layer is shipped and verified by the same core team.
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <li className="flex items-start gap-2 rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs font-semibold text-[#0F2D54] sm:text-sm">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
              <span>Modern Web &amp; App Development (Next.js, React, TypeScript)</span>
            </li>
            <li className="flex items-start gap-2 rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs font-semibold text-[#0F2D54] sm:text-sm">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
              <span>Robust Backend Systems (Node.js, Python, PostgreSQL, Prisma)</span>
            </li>
            <li className="flex items-start gap-2 rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs font-semibold text-[#0F2D54] sm:text-sm">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
              <span>Advanced Digital Marketing Analytics (Server-side tracking, CAPI, GA4)</span>
            </li>
          </ul>
        </section>

        <section aria-labelledby="about-faq-heading" className="my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <h2 id="about-faq-heading" className="mb-5 font-display text-xl font-bold text-[#0F2D54] sm:text-2xl">
            About The Software Lab: FAQs
          </h2>
          <FAQAccordion faqs={aboutFaqs} />
        </section>

        {/* Action Banner */}
        <section className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-base font-bold text-[#0F2D54] sm:text-lg">
                Looking for an engineering partner you can rely on?
              </p>
              <p className="text-xs text-slate-600 sm:text-sm">
                Talk directly with our team in Dehradun about your software or growth objectives.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md bg-[#0F2D54] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#143e74] sm:text-sm"
              >
                Connect With Us <ArrowRight className="ml-1.5 size-3.5" />
              </Link>
              <a
                href="https://wa.me/919870871386?text=Hello%20The%20Software%20Lab,%20I%20would%20like%20to%20learn%20more%20about%20your%20team."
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
