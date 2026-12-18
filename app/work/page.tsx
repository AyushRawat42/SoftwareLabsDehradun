import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Building2, ExternalLink, GraduationCap, Layers3, School } from 'lucide-react';
import AiSummary from '@/components/AiSummary';
import AuditCtaBand from '@/components/ui/AuditCtaBand';
import InnerPageHero from '@/components/ui/InnerPageHero';
import SectionBadge from '@/components/ui/SectionBadge';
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
    answer:
      'The portfolio features Sushila Institute of Medical Sciences (www.sims.college), Mahadevi College of Pharmacy, Aspire Sports & Defence Academy (theaspireacademy.in), and our Higher Education / School ERP and Hotel PMS builds.',
  },
  {
    question: 'Are client names shown for every project?',
    answer:
      'Live client websites are named where published (such as SIMS College, Mahadevi College of Pharmacy, and Aspire Academy). Shared product portals such as the University ERP, School Parent-Student Portal, and Hotel PMS are presented by system architecture.',
  },
  {
    question: 'How were the speed scores measured?',
    answer:
      'SIMS College (98/100) and Aspire Academy (97/100 mobile) reflect production PageSpeed benchmarks recorded for their deployed web experiences.',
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

      <main className="overflow-x-clip bg-white text-[#0F172A]">
        <InnerPageHero
          title="Deployed Next.js Websites, Technical SEO & Institutional ERP Work"
          description="Production case studies spanning custom Next.js website development, technical SEO and Google Ads retainers, GA4/GTM and Meta CAPI conversion tracking, and custom college and school ERP portals."
          primaryCta={{ label: 'Free SEO Audit', href: '/#audit-form' }}
          secondaryCta={{ label: 'All Capabilities', href: '/services' }}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Work & Case Studies' },
          ]}
        />

        {/* Quick Summary (SSR AEO Block) */}
        <div className="bg-white pt-10 sm:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AiSummary
              title="Portfolio & Verified Results Summary"
              summary="Software Lab's production portfolio showcases deployed SEO, Answer Engine Optimization (AEO), Next.js web applications, and institutional ERP platforms built from Dehradun. Highlighted engagements demonstrate verified organic search growth, mobile speed benchmarks, and direct local inquiries."
              bullets={[
                'SIMS College (Dehradun): 252K+ organic impressions, 2,776 clicks (89% mobile), Avg. Pos. 2.3, 839 Top-10 queries, 98/100 PageSpeed.',
                'Aspire Sports Academy (Dehradun): 20+ direct Google calls, 20+ website enquiries, and 97/100 mobile speed.',
                'Additional Deployments: Mahadevi College of Pharmacy, Higher Education Campus ERP, K-12 Parent-Student Portal, and Hotel PMS.',
                'How to Start: Request a Free SEO Audit tailored to your institution or clinic.',
              ]}
            />
          </div>
        </div>

        {/* 6-Card Portfolio Grid */}
        <section aria-label="Portfolio Case Studies" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
              Selected Client Websites, SEO Funnels &amp; Campus Portals
            </h2>
            <SectionBadge className="mt-3">Production Deployments</SectionBadge>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {/* Card 1: SIMS College */}
              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-all hover:border-blue-300 hover:bg-white hover:shadow-md">
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                      Medical College · www.sims.college
                    </span>
                    <a
                      href="https://sims.college/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#2563EB]"
                      aria-label="Visit Sushila Institute of Medical Sciences live site"
                    >
                      Live <ExternalLink className="size-3" />
                    </a>
                  </div>

                  <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
                    <Image
                      src="/images/sims/sims-case-study-hero.webp"
                      alt="Sushila Institute of Medical Sciences Next.js web app and admissions funnel preview"
                      width={795}
                      height={645}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="h-full w-full object-contain p-2"
                    />
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    <Link href="/case-studies/sims-college" className="hover:text-[#2563EB]">
                      Sushila Institute of Medical Sciences (SIMS)
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    Full Next.js App Router rebuild, technical SEO sprint, GA4/GTM conversion tracking, and Google Ads restructuring turning mobile visitors into verified admissions inquiries.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                      252K+ Impressions
                    </span>
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                      2,776 Clicks (89% mobile)
                    </span>
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                      Avg. Pos. 2.3 (1.9 Mobile)
                    </span>
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                      839 Top-10 Queries
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] font-medium text-slate-500">
                    Verified Google Search Console data · First 6 months of engagement
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
                  <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                    98/100 PageSpeed
                  </span>
                  <SimsScreenshotsModal />
                </div>
              </article>

              {/* Card 2: Mahadevi College of Pharmacy */}
              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-all hover:border-blue-300 hover:bg-white hover:shadow-md">
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                      Pharmacy College · Next.js
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB]">
                      <Layers3 className="size-3.5" />
                      Lead Funnel
                    </span>
                  </div>

                  <div className="mb-4 flex aspect-[4/3] w-full flex-col justify-between rounded-xl border border-white/10 bg-gradient-to-br from-[#0B1B34] via-[#0F172A] to-[#1E3A8A] p-4 text-white">
                    <span className="w-fit rounded-full border border-[#38BDF8]/30 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#38BDF8]">
                      CUSTOM NEXT.JS SHOWCASE
                    </span>
                    <div>
                      <p className="font-display text-base font-bold leading-snug">
                        Mahadevi College of Pharmacy
                      </p>
                      <p className="mt-1 text-xs text-slate-300">
                        Program showcase architecture, mobile-first inquiry routing, and admissions lead funnel.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-[#38BDF8]">
                      <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5">Next.js</span>
                      <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5">Admissions Funnel</span>
                    </div>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Mahadevi College of Pharmacy
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    Custom Next.js institutional showcase and structured lead funnel designed to guide prospective pharmacy applicants directly into counselor inquiries.
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
                  <Link href="/services/web-development" className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F172A] hover:text-[#2563EB]">
                    Next.js Web Dev <ArrowUpRight className="size-3.5" />
                  </Link>
                  <Link href="/contact?service=web-development" className="text-xs font-semibold text-[#2563EB] hover:underline">
                    Scope Similar Build
                  </Link>
                </div>
              </article>

              {/* Card 3: Aspire Sports & Defence Academy */}
              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-all hover:border-blue-300 hover:bg-white hover:shadow-md">
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                      Academy · theaspireacademy.in
                    </span>
                    <a
                      href="https://www.theaspireacademy.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#2563EB]"
                      aria-label="Visit Aspire Sports & Defence Academy live site"
                    >
                      Live <ExternalLink className="size-3" />
                    </a>
                  </div>

                  <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
                    <Image
                      src="/images/aspire/aspire-case-study-hero.webp"
                      alt="Aspire Sports and Defence Academy web app and admissions portal preview"
                      width={778}
                      height={702}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="h-full w-full object-contain p-2"
                    />
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    <Link href="/case-studies/aspire-academy" className="hover:text-[#2563EB]">
                      Aspire Sports &amp; Defence Academy
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    High-converting sports coaching and defence preparation admissions portal with 97/100 mobile speed and instant WhatsApp inquiry routing.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                      20+ Direct Google Calls
                    </span>
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                      20+ Website Enquiries
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
                  <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                    97/100 Mobile Speed
                  </span>
                  <AspireScreenshotsModal />
                </div>
              </article>

              {/* Card 4: Higher Education Campus ERP */}
              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-all hover:border-blue-300 hover:bg-white hover:shadow-md">
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                      Higher Education ERP
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB]">
                      <GraduationCap className="size-3.5" />
                      College Portal
                    </span>
                  </div>

                  <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
                    <Image
                      src="/images/college-portal/college-conversion-ui.webp"
                      alt="College and University ERP portal course pathways and quick-apply modal"
                      width={774}
                      height={616}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="h-full w-full object-contain p-2"
                    />
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    <Link href="/case-studies/college-portal" className="hover:text-[#2563EB]">
                      Higher Education Campus ERP
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    Unified digital campus portal connecting faculty, examinations, student lifecycle, NEP 2020 credit allocation, and continuous NAAC compliance reporting.
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
                  <Link href="/case-studies/college-portal" className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline">
                    Read Case Study <ArrowUpRight className="size-3.5" />
                  </Link>
                  <Link href="/services/erp-development" className="text-xs font-semibold text-[#0F172A] hover:text-[#2563EB]">
                    ERP Services
                  </Link>
                  <CollegePortalScreenshotsModal />
                </div>
              </article>

              {/* Card 5: School ERP & Parent-Student Portal */}
              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-all hover:border-blue-300 hover:bg-white hover:shadow-md">
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                      School ERP · K-12 Portal
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB]">
                      <School className="size-3.5" />
                      Parent-Student
                    </span>
                  </div>

                  <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
                    <Image
                      src="/images/parent-portal/daily-engagement-mobile.webp"
                      alt="School ERP parent-student attendance and fee ledger mobile preview"
                      width={798}
                      height={621}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="h-full w-full object-contain p-2"
                    />
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    <Link href="/case-studies/parent-student-portal" className="hover:text-[#2563EB]">
                      School ERP &amp; Parent-Student Portal
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    Mobile-first school operations platform replacing ad-hoc WhatsApp broadcasts with real-time attendance, homework logs, circulars, and fee ledgers.
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
                  <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                    4 Screen Tours
                  </span>
                  <PortalScreenshotsModal />
                </div>
              </article>

              {/* Card 6: Hotel PMS & Custom Cloud Systems */}
              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-all hover:border-blue-300 hover:bg-white hover:shadow-md">
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                      Hospitality &amp; SaaS · Hotel PMS
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB]">
                      <Building2 className="size-3.5" />
                      Cloud ERP
                    </span>
                  </div>

                  <div className="mb-4 flex aspect-[4/3] w-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-[#0F172A]">
                    <span className="w-fit rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-blue-700">
                      OPERATIONAL SOFTWARE
                    </span>
                    <div>
                      <p className="font-display text-base font-bold leading-snug">
                        Hotel Property Management System (PMS)
                      </p>
                      <p className="mt-1 text-xs text-[#475569]">
                        Front-desk reservations, room inventory, billing workflows, and multi-role staff dashboards.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-blue-700">
                      <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5">Reservations</span>
                      <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5">Billing</span>
                    </div>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Hotel PMS &amp; Custom Operational Portals
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    Purpose-built Hotel Property Management Systems and B2B cloud dashboards eliminating spreadsheet friction across bookings, billing, and approvals.
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
                  <Link href="/services/custom-software-erp" className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F172A] hover:text-[#2563EB]">
                    Custom ERP &amp; PMS <ArrowUpRight className="size-3.5" />
                  </Link>
                  <Link href="/contact?service=custom-erp" className="text-xs font-semibold text-[#2563EB] hover:underline">
                    Request Scoping
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section aria-labelledby="work-faq-heading" className="border-t border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 id="work-faq-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Questions About Our Deployed Work
              </h2>
              <SectionBadge className="mb-6 mt-3">Portfolio FAQs</SectionBadge>
              <FAQAccordion faqs={workFaqs} />
            </div>
          </div>
        </section>

        <AuditCtaBand
          title="Have a campus portal, clinic site, or local SEO growth goal?"
          description="Request a free 3-minute AI Visibility & Local SEO video audit or discuss a custom Next.js or ERP build with Software Lab."
          primaryLabel="Free SEO Audit"
          primaryHref="/#audit-form"
          secondaryLabel="Discuss Your Portal"
          secondaryHref="/contact"
        />
      </main>
    </>
  );
}
