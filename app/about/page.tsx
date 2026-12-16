import Link from 'next/link';
import { CheckCircle2, Compass, ShieldCheck, Zap } from 'lucide-react';
import AiSummary from '@/components/AiSummary';
import AuditCtaBand from '@/components/ui/AuditCtaBand';
import InnerPageHero from '@/components/ui/InnerPageHero';
import SectionBadge from '@/components/ui/SectionBadge';
import FAQAccordion from '@/components/FAQAccordion';
import { BreadcrumbJsonLd, createFAQStructuredData, JsonLd, ORGANIZATION_ID } from '@/components/JsonLd';
import { createMetadata, SITE_URL } from '@/lib/seo-config';

export const metadata = createMetadata('/about');

const aboutFaqs = [
  {
    question: 'Where is Software Lab based?',
    answer: 'Software Lab is based in Dehradun, Uttarakhand, India, and serves organizations across India.',
  },
  {
    question: 'What does Software Lab do?',
    answer:
      'We specialize in SEO & Answer Engine Optimization (AEO) for local businesses, colleges, clinics, and academies, alongside Next.js web development, custom ERP/CRM portals, Google Ads, and GA4/GTM analytics.',
  },
  {
    question: 'Which organizations does the team work with?',
    answer: 'Software Lab works with educational institutions, schools, colleges, healthcare clinics, and growing businesses.',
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
    { name: 'About Software Lab', path: '/about' },
  ];

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Software Lab | SEO, AEO & Engineering Studio',
    description:
      'Meet Software Lab—Dehradun’s dedicated SEO, AEO & Next.js engineering team helping institutions and businesses win organic visibility and growth.',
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

      <main className="overflow-x-clip bg-white text-[#0F172A]">
        <InnerPageHero
          title="Founder-Led SEO, AI Search (AEO) & Next.js Engineering"
          description="Software Lab pairs Answer Engine Optimization (AEO), Local SEO, and measurable performance marketing with senior Next.js and TypeScript software engineering—built from Dehradun for colleges, clinics, academies, and growing businesses."
          primaryCta={{ label: 'Free SEO Audit', href: '/#audit-form' }}
          secondaryCta={{ label: 'Explore Deployed Work', href: '/work' }}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'About' },
          ]}
        />

        {/* Quick Summary (SSR AEO Block) */}
        <div className="bg-white pt-10 sm:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AiSummary
              title="About Software Lab"
              summary="Software Lab is a founder-led SEO, Answer Engine Optimization (AEO), and Next.js engineering studio headquartered in Dehradun, Uttarakhand. We help colleges, schools, healthcare clinics, coaching academies, and businesses capture organic search and AI visibility across India."
              bullets={[
                'Location & Reach: Based in Dehradun, Uttarakhand, serving local and pan-India clients.',
                'Primary Specialization: SEO, AEO (ChatGPT, Perplexity, Google AI Overviews), and Local Google Maps optimization.',
                'Engineering Capabilities: Custom Next.js websites, institutional ERPs, CRMs, Hotel PMS, and GA4/GTM tracking.',
                'Operating Principle: Direct engineer communication with transparent monthly reporting and zero lock-in contracts.',
              ]}
            />
          </div>
        </div>

        {/* Core Pillars */}
        <section aria-label="Core Engineering Pillars" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionBadge>How We Operate</SectionBadge>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
              Built Around Measurable Outcomes, Not Agency Jargon
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-blue-300">
                <div>
                  <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                    <Zap className="size-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Solve the Real Problem
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">
                    We begin by understanding user journeys, search intent, and operational workflows before writing code, ensuring every project solves real acquisition or operational friction.
                  </p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs font-medium text-[#0F172A]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Deep requirements &amp; keyword mapping</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Zero template bloat</span>
                  </li>
                </ul>
              </article>

              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-blue-300">
                <div>
                  <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                    <Compass className="size-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Dehradun Roots, Pan-India Reach
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">
                    Headquartered in{' '}
                    <Link href="/dehradun" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                      Dehradun, Uttarakhand
                    </Link>
                    , our studio delivers local SEO, AEO, Next.js web, and ERP systems for academies, colleges, and clinics across India and globally.
                  </p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs font-medium text-[#0F172A]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Direct engineer &amp; strategist access</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Transparent monthly reporting</span>
                  </li>
                </ul>
              </article>

              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-blue-300 sm:col-span-2 lg:col-span-1">
                <div>
                  <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                    <ShieldCheck className="size-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Durable Architecture &amp; Support
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">
                    We write clean TypeScript, build with Next.js and Tailwind CSS, implement verified JSON-LD schema, and maintain systems with guaranteed SLAs.
                  </p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs font-medium text-[#0F172A]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>Enterprise code &amp; schema standards</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[#2563EB]" />
                    <span>No lock-in contracts</span>
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* Who is Software Lab */}
        <section aria-labelledby="who-is-software-lab-heading" className="border-t border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <SectionBadge>The Company</SectionBadge>
              <h2 id="who-is-software-lab-heading" className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Who Is Software Lab?
              </h2>
              <p className="mt-4 max-w-4xl text-sm leading-7 text-[#475569] sm:text-base">
                Software Lab is a founder-led SEO, AI Search (AEO), engineering, and performance marketing studio based in Dehradun, Uttarakhand, serving India and global remote clients. Alongside our flagship local SEO &amp; AEO growth retainers, our engineering team delivers{' '}
                <Link href="/services/web-development" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                  WordPress to Next.js migration
                </Link>
                ,{' '}
                <Link href="/services/custom-software-erp" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                  custom college and school ERP portals
                </Link>
                ,{' '}
                <Link href="/services/google-ads-management" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                  Google Ads management
                </Link>
                , and{' '}
                <Link href="/industries/education-healthcare" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                  admissions and patient-inquiry portals for education and healthcare
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Dark Navy Who We Serve Band */}
        <section aria-labelledby="who-we-serve-heading" className="relative overflow-hidden bg-[#0B1B34] py-14 text-white sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(30,58,138,0.35),transparent_65%)]"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionBadge variant="dark">Who We Serve</SectionBadge>
            <h2 id="who-we-serve-heading" className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
              Technology &amp; Search Growth for Organizations With Real Needs
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {audience.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-200 backdrop-blur-xs"
                >
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#38BDF8]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Tech Stack & FAQs */}
        <section aria-labelledby="tech-stack-philosophy-heading" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <SectionBadge>Engineering Philosophy</SectionBadge>
              <h2 id="tech-stack-philosophy-heading" className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Our Technology Stack &amp; Engineering Philosophy
              </h2>
              <p className="mt-3 max-w-4xl text-sm leading-7 text-[#475569] sm:text-base">
                Building scalable web apps, custom CRMs, and enterprise ERPs requires more than basic templates—it requires a durable engineering stack wired directly to attribution. From{' '}
                <Link href="/services/web-development" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                  custom Next.js website development
                </Link>{' '}
                and{' '}
                <Link href="/services/custom-software-erp" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                  custom college and school ERP portals
                </Link>{' '}
                to{' '}
                <Link href="/services/seo-digital-marketing" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                  technical SEO and Google Ads retainers
                </Link>{' '}
                and{' '}
                <Link href="/services/web-analytics-tracking" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                  GA4, GTM, and Meta CAPI conversion tracking setup
                </Link>
                , every layer is shipped and verified by the same core team.
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <li className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-[#0F172A]">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                  <span>Modern Web &amp; App Development (Next.js, React, TypeScript)</span>
                </li>
                <li className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-[#0F172A]">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                  <span>Robust Backend Systems (Node.js, Python, PostgreSQL, Prisma)</span>
                </li>
                <li className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-[#0F172A]">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                  <span>Advanced Digital Marketing Analytics (Server-side CAPI, GA4)</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <SectionBadge>FAQs</SectionBadge>
              <h2 id="about-faq-heading" className="mb-6 mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                About Software Lab: FAQs
              </h2>
              <FAQAccordion faqs={aboutFaqs} />
            </div>
          </div>
        </section>

        <AuditCtaBand
          title="Looking for an SEO, AEO, and engineering partner you can rely on?"
          description="Request a free 3-minute AI Visibility & Local SEO video audit or talk directly with our team in Dehradun."
          primaryLabel="Free SEO Audit"
          primaryHref="/#audit-form"
          secondaryLabel="Connect With Us"
          secondaryHref="/contact"
        />
      </main>
    </>
  );
}
