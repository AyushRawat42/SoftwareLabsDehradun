import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Building2, ExternalLink, GraduationCap, Layers3, MessageSquare, Phone, School } from 'lucide-react';
import PageContainer from '@/components/PageContainer';
import CollegePortalScreenshotsModal from '@/components/CollegePortalScreenshotsModal';
import PortalScreenshotsModal from '@/components/PortalScreenshotsModal';
import SimsScreenshotsModal from '@/components/SimsScreenshotsModal';
import AspireScreenshotsModal from '@/components/AspireScreenshotsModal';
import FAQAccordion from '@/components/FAQAccordion';
import { BreadcrumbJsonLd, createFAQStructuredData, JsonLd, ORGANIZATION_ID } from '@/components/JsonLd';
import { createMetadata, SITE_URL } from '@/lib/seo-config';

export const metadata = createMetadata('/work');

const workFaqs = [
  {
    question: 'What kind of projects are shown in the portfolio?',
    answer: 'The portfolio features Sushila Institute of Medical Sciences (www.sims.college), Mahadevi College of Pharmacy, Aspire Sports & Defence Academy (theaspireacademy.in), and our Higher Education / School ERP and Hotel PMS builds.',
  },
  {
    question: 'Are client names shown for every project?',
    answer: 'Live client websites are named where published (such as SIMS College, Mahadevi College of Pharmacy, and Aspire Academy). Shared product portals such as the University ERP, School Parent-Student Portal, and Hotel PMS are presented by system architecture.',
  },
  {
    question: 'How should I interpret the performance scores shown?',
    answer: 'The portfolio reports PageSpeed figures for SIMS College and Aspire Academy as portfolio-reported benchmarks rather than static guarantees across all network conditions.',
  },
];

export default function WorkPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Work & Case Studies', path: '/work' },
  ];

  const workSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Next.js Web, Technical SEO & Campus ERP Case Studies',
    description:
      'Explore deployed Next.js websites, technical SEO, GA4/GTM tracking, and ERP builds for SIMS College, Mahadevi College of Pharmacy, Aspire Academy & more.',
    url: `${SITE_URL}/work`,
    provider: {
      '@id': ORGANIZATION_ID,
    },
  };
  const faqSchema = createFAQStructuredData(workFaqs);

  return (
    <>
      <JsonLd data={workSchema} />
      <JsonLd data={faqSchema} />
      <BreadcrumbJsonLd items={breadcrumbs} />

      <PageContainer>
        {/* Header Section */}
        <section className="text-left">
          <nav aria-label="Breadcrumbs" className="mb-2 flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#10A5B5]">Home</Link>
            <span>/</span>
            <span className="font-semibold text-[#0F2D54]">Work &amp; Case Studies</span>
          </nav>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#10A5B5]/30 bg-[#10A5B5]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0d8592]">
            Production Deployments · Websites, SEO &amp; ERPs
          </div>
          <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F2D54] sm:text-4xl lg:text-5xl">
            Deployed Next.js Websites, Technical SEO &amp; Institutional ERP Work
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Production case studies spanning{' '}
            <Link href="/services/web-development" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              custom Next.js website development
            </Link>
            ,{' '}
            <Link href="/services/seo-digital-marketing" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              technical SEO and Google Ads retainers
            </Link>
            ,{' '}
            <Link href="/services/web-analytics-tracking" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              GA4, GTM, and Meta CAPI conversion tracking setup
            </Link>
            , and{' '}
            <Link href="/services/custom-software-erp" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              custom college and school ERP portals
            </Link>
            .
          </p>
        </section>

        {/* 6-Card Responsive Grid */}
        <section
          aria-label="Portfolio Case Studies"
          className="my-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5"
        >
          {/* Card 1: Sushila Institute of Medical Sciences (SIMS College) */}
          <div className="flex flex-col justify-between rounded-xl border-2 border-[#0F2D54]/30 bg-white p-4 shadow-xs transition-all hover:border-[#0F2D54] hover:shadow-md">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="rounded bg-[#0F2D54]/10 px-2 py-0.5 text-[11px] font-bold text-[#0F2D54]">
                  Medical College · www.sims.college
                </span>
                <a
                  href="https://sims.college/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-[#0F2D54]"
                  aria-label="Visit Sushila Institute of Medical Sciences live site"
                >
                  Live <ExternalLink className="size-3" />
                </a>
              </div>

              <div className="relative mb-2.5 aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
                <Image
                  src="/images/sims/sims-case-study-hero.webp"
                  alt="Sushila Institute of Medical Sciences Next.js web app and admissions funnel preview"
                  width={795}
                  height={645}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="h-full w-full object-contain"
                />
              </div>

              <h2 className="font-display text-base font-bold text-[#0F2D54]">
                <Link href="/case-studies/sims-college" className="hover:text-[#0d8592]">
                  Sushila Institute of Medical Sciences (SIMS)
                </Link>
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Full Next.js App Router rebuild, technical SEO sprint, GA4/GTM conversion tracking, and Google Ads restructuring turning mobile visitors into verified admissions inquiries.
              </p>
            </div>

            <div className="mt-3 border-t border-slate-100 pt-2.5 flex items-center justify-between">
              <span className="text-[10px] font-semibold text-emerald-600">98/100 Speed · SEO + Ads</span>
              <SimsScreenshotsModal />
            </div>
          </div>

          {/* Card 2: Mahadevi College of Pharmacy */}
          <div className="flex flex-col justify-between rounded-xl border-2 border-[#10A5B5]/40 bg-white p-4 shadow-xs transition-all hover:border-[#10A5B5] hover:shadow-md">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="rounded bg-[#10A5B5]/15 px-2 py-0.5 text-[11px] font-bold text-[#0d8592]">
                  Pharmacy College · Next.js
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0d8592]">
                  <Layers3 className="size-3.5" />
                  Lead Funnel
                </span>
              </div>

              <div className="mb-2.5 flex aspect-[4/3] w-full flex-col justify-between rounded-lg border border-slate-200 bg-gradient-to-br from-[#0A1729] to-[#0F2D54] p-4 text-white">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-[#10A5B5]/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#8de4e9]">
                    CUSTOM NEXT.JS SHOWCASE
                  </span>
                </div>
                <div>
                  <p className="font-display text-base font-bold leading-snug">
                    Mahadevi College of Pharmacy
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Program showcase architecture, mobile-first inquiry routing, and admissions lead funnel.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 text-[10px] font-mono text-[#8de4e9]">
                  <span className="rounded border border-white/15 bg-white/5 px-2 py-0.5">Next.js</span>
                  <span className="rounded border border-white/15 bg-white/5 px-2 py-0.5">Admissions Funnel</span>
                </div>
              </div>

              <h2 className="font-display text-base font-bold text-[#0F2D54]">
                Mahadevi College of Pharmacy
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Custom Next.js institutional showcase and structured lead funnel designed to guide prospective pharmacy applicants directly into counselor inquiries.
              </p>
            </div>

            <div className="mt-3 border-t border-slate-100 pt-2.5 flex items-center justify-between">
              <Link href="/services/web-development" className="text-[11px] font-semibold text-[#0F2D54] hover:text-[#0d8592]">
                Next.js Web Dev →
              </Link>
              <Link href="/contact?service=web-development" className="text-[11px] font-semibold text-[#0d8592] hover:underline">
                Scope Similar Build
              </Link>
            </div>
          </div>

          {/* Card 3: Aspire Sports & Defence Academy */}
          <div className="flex flex-col justify-between rounded-xl border-2 border-amber-500/30 bg-white p-4 shadow-xs transition-all hover:border-amber-600 hover:shadow-md">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="rounded bg-amber-500/10 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                  Academy · theaspireacademy.in
                </span>
                <a
                  href="https://www.theaspireacademy.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-[#0F2D54]"
                  aria-label="Visit Aspire Sports & Defence Academy live site"
                >
                  Live <ExternalLink className="size-3" />
                </a>
              </div>

              <div className="relative mb-2.5 aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
                <Image
                  src="/images/aspire/aspire-case-study-hero.webp"
                  alt="Aspire Sports and Defence Academy web app and admissions portal preview"
                  width={778}
                  height={702}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="h-full w-full object-contain"
                />
              </div>

              <h2 className="font-display text-base font-bold text-[#0F2D54]">
                <Link href="/case-studies/aspire-academy" className="hover:text-[#0d8592]">
                  Aspire Sports &amp; Defence Academy
                </Link>
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                High-converting sports coaching and defence preparation admissions portal with 97/100 mobile speed and instant WhatsApp inquiry routing.
              </p>
            </div>

            <div className="mt-3 border-t border-slate-100 pt-2.5 flex items-center justify-between">
              <span className="text-[10px] font-semibold text-amber-700">97/100 Speed</span>
              <AspireScreenshotsModal />
            </div>
          </div>

          {/* Card 4: Higher Education Campus ERP */}
          <div className="flex flex-col justify-between rounded-xl border-2 border-[#0F2D54]/30 bg-white p-4 shadow-xs transition-all hover:border-[#0F2D54] hover:shadow-md">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="rounded bg-[#0F2D54]/10 px-2 py-0.5 text-[11px] font-bold text-[#0F2D54]">
                  Higher Education ERP
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#10A5B5]">
                  <GraduationCap className="size-3.5" />
                  College Portal
                </span>
              </div>

              <div className="relative mb-2.5 aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
                <Image
                  src="/images/college-portal/college-conversion-ui.webp"
                  alt="College and University ERP portal course pathways and quick-apply modal"
                  width={774}
                  height={616}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="h-full w-full object-contain"
                />
              </div>

              <h2 className="font-display text-base font-bold text-[#0F2D54]">
                <Link href="/case-studies/college-portal" className="hover:text-[#0d8592]">
                  Higher Education Campus ERP
                </Link>
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Unified digital campus portal connecting faculty, examinations, student lifecycle, NEP 2020 credit allocation, and continuous NAAC compliance reporting.
              </p>
            </div>

            <div className="mt-3 border-t border-slate-100 pt-2.5 flex items-center justify-between">
              <span className="text-[10px] font-semibold text-[#0F2D54]">NEP 2020 &amp; NAAC</span>
              <CollegePortalScreenshotsModal />
            </div>
          </div>

          {/* Card 5: School ERP & Parent-Student Portal */}
          <div className="flex flex-col justify-between rounded-xl border-2 border-[#10A5B5]/40 bg-white p-4 shadow-xs transition-all hover:border-[#10A5B5] hover:shadow-md">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="rounded bg-[#10A5B5]/15 px-2 py-0.5 text-[11px] font-bold text-[#0d8592]">
                  School ERP · K-12 Portal
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0d8592]">
                  <School className="size-3.5" />
                  Parent-Student
                </span>
              </div>

              <div className="relative mb-2.5 aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
                <Image
                  src="/images/parent-portal/daily-engagement-mobile.webp"
                  alt="School ERP parent-student attendance and fee ledger mobile preview"
                  width={798}
                  height={621}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="h-full w-full object-contain"
                />
              </div>

              <h2 className="font-display text-base font-bold text-[#0F2D54]">
                <Link href="/case-studies/parent-student-portal" className="hover:text-[#0d8592]">
                  School ERP &amp; Parent-Student Portal
                </Link>
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Mobile-first school operations platform replacing ad-hoc WhatsApp broadcasts with real-time attendance, homework logs, circulars, and fee ledgers.
              </p>
            </div>

            <div className="mt-3 border-t border-slate-100 pt-2.5 flex items-center justify-between">
              <span className="text-[10px] font-medium text-slate-500">4 Screen Tours</span>
              <PortalScreenshotsModal />
            </div>
          </div>

          {/* Card 6: Hotel PMS & Custom Cloud Systems */}
          <div className="flex flex-col justify-between rounded-xl border-2 border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-[#10A5B5] hover:shadow-md">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-[#0F2D54]">
                  Hospitality &amp; SaaS · Hotel PMS
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#10A5B5]">
                  <Building2 className="size-3.5" />
                  Cloud ERP
                </span>
              </div>

              <div className="mb-2.5 flex aspect-[4/3] w-full flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-4 text-[#0F2D54]">
                <span className="w-fit rounded bg-[#0F2D54]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0F2D54]">
                  OPERATIONAL SOFTWARE
                </span>
                <div>
                  <p className="font-display text-base font-bold leading-snug">
                    Hotel Property Management System (PMS)
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Front-desk reservations, room inventory, billing workflows, and multi-role staff dashboards.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 text-[10px] font-mono text-[#0d8592]">
                  <span className="rounded border border-slate-200 bg-white px-2 py-0.5">Reservations</span>
                  <span className="rounded border border-slate-200 bg-white px-2 py-0.5">Billing</span>
                </div>
              </div>

              <h2 className="font-display text-base font-bold text-[#0F2D54]">
                Hotel PMS &amp; Custom Operational Portals
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Purpose-built Hotel Property Management Systems and B2B cloud dashboards eliminating spreadsheet friction across bookings, billing, and approvals.
              </p>
            </div>

            <div className="mt-3 border-t border-slate-100 pt-2.5 flex items-center justify-between">
              <Link href="/services/custom-software-erp" className="text-[11px] font-semibold text-[#0F2D54] hover:text-[#0d8592]">
                Custom ERP &amp; PMS →
              </Link>
              <Link href="/contact?service=custom-erp" className="text-[11px] font-semibold text-[#0d8592] hover:underline">
                Request Scoping
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="work-faq-heading" className="my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <h2 id="work-faq-heading" className="mb-5 font-display text-xl font-bold text-[#0F2D54] sm:text-2xl">
            Portfolio FAQs
          </h2>
          <FAQAccordion faqs={workFaqs} />
        </section>

        {/* Action Banner */}
        <section className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-base font-bold text-[#0F2D54] sm:text-lg">
                Have a campus portal or institutional website to build?
              </p>
              <p className="text-xs text-slate-600 sm:text-sm">
                Let us build a high-performance system tailored to your school, college, or university.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md bg-[#0F2D54] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#143e74] sm:text-sm"
              >
                Discuss Your Portal <ArrowRight className="ml-1.5 size-3.5" />
              </Link>
              <a
                href="https://wa.me/919870871386?text=Hello%20The%20Software%20Lab,%20I%20am%20interested%20in%20a%20campus/school%20portal."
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
