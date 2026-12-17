import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, ExternalLink, Search, Target, TrendingUp } from 'lucide-react';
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

export const metadata = createMetadata('/services/seo-digital-marketing');

const seoAdsFaqs = [
  {
    question: 'Why do you charge a flat monthly retainer instead of a percentage of ad spend?',
    answer:
      'Percentage-of-spend agency models create an incentive to push higher budgets regardless of lead quality. Our flat monthly retainer aligns our work with qualified cost-per-inquiry—your Google and Meta ad spend goes 100% directly to the ad platforms.',
  },
  {
    question: 'What happens inside the 30-Day Technical SEO & Search Visibility Sprint?',
    answer:
      'We execute a full Google Search Console and crawl audit, fix canonical and indexation leaks, rewrite commercial titles and meta descriptions for CTR, deploy Organization/Service/FAQ JSON-LD schema, resolve Core Web Vitals bottlenecks, and build a buyer-intent keyword map.',
  },
  {
    question: 'How do local SEO in Dehradun and Google Ads work together?',
    answer:
      'Google Search and Performance Max campaigns capture immediate commercial demand across Dehradun, Uttarakhand, and pan-India targets, while technical SEO and Google Business Profile optimization compound organic search rankings over time.',
  },
  {
    question: 'How do you prove which SEO pages and ad campaigns generate real inquiries?',
    answer:
      'Every SEO and ads engagement integrates directly with our GA4, GTM, and Meta CAPI conversion tracking setup so form submissions, tel: phone calls, and WhatsApp clicks are tied back to exact search queries and campaigns.',
  },
];

export default function SeoDigitalMarketingPage() {
  const serviceJsonLd = createServiceStructuredData({
    name: 'Technical SEO & Google Ads Retainers for Lead Growth',
    serviceType: 'Technical SEO, Local SEO & Google/Meta Ads Management',
    description:
      'Flat monthly SEO and Google/Meta Ads retainers focused on qualified inquiries—not vanity clicks. Technical SEO, local rankings, and search sprints by Software Lab.',
    path: '/services/seo-digital-marketing',
  });

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'SEO & Google Ads Retainers', path: '/services/seo-digital-marketing' },
  ];

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={createFAQStructuredData(seoAdsFaqs)} />
      <BreadcrumbJsonLd items={breadcrumbs} />

      <main className="overflow-x-clip bg-white text-[#0F172A]">
        <InnerPageHero
          title="Compound Qualified Organic & Paid Search Leads—On Flat Monthly Retainers"
          description="Software Lab helps Indian and global B2B, education, healthcare, and service organizations turn Google Search, Answer Engine Optimization (AEO), and Google & Meta Ads into qualified inquiries—backed by fast Next.js landing pages and GA4, GTM & Meta CAPI conversion tracking."
          primaryCta={{ label: 'Book Free 15-Min SEO & Ads Audit', href: '/contact?service=seo-retainer' }}
          secondaryCta={{ label: 'Dehradun Local SEO Page', href: '/dehradun' }}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: 'Technical SEO & Google Ads' },
          ]}
        />

        {/* Quick Summary (SSR AEO Block) */}
        <div className="bg-white pt-10 sm:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AiSummary
              title="SEO & Paid Search Retainers Overview"
              summary="Software Lab delivers 30-day Technical SEO sprints and flat-fee monthly SEO, AEO, and Google Ads retainers for Dehradun and pan-India organizations. We combine crawl hygiene, Google Maps optimization, and Search/Performance Max campaigns without charging any percentage of ad spend."
              bullets={[
                'Target Clients: Colleges, clinics, academies, and B2B companies focused on qualified lead cost.',
                'Core Deliverables: Search Console fixes, JSON-LD schema, buyer-intent pages, and PMax negative-keyword hygiene.',
                'Verified SIMS College Proof: 252K+ impressions, 2,776 clicks, and 839 Top-10 queries in the first 6 months.',
                'How to Start: Begin with a Free SEO Audit—100% transparent flat monthly pricing.',
              ]}
            />
          </div>
        </div>

        {/* Engagement Tiers */}
        <section aria-labelledby="seo-tiers-heading" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionBadge>Productized Engagement Tiers</SectionBadge>
            <h2 id="seo-tiers-heading" className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
              Technical SEO Sprints &amp; Flat-Fee Growth Retainers
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <article className="flex flex-col justify-between rounded-2xl border-2 border-blue-200 bg-[#F8FAFC] p-6 transition-colors hover:border-blue-400 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
                      <Search className="size-3.5" />
                      Tier 1 · Entry Offer
                    </span>
                    <span className="text-xs font-semibold text-[#0F172A]">30-Day Sprint</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                    30-Day Technical SEO &amp; Search Visibility Sprint
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569] sm:text-base">
                    A fixed-scope 30-day overhaul fixing indexation, canonicals, structured schema, and CTR bottlenecks holding back your commercial pages.
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5 text-sm text-[#0F172A]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Full Google Search Console, crawl &amp; canonical hygiene audit</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>CTR-focused metadata rewrite &amp; contextual internal linking mesh</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Organization, Service &amp; FAQPage JSON-LD schema implementation</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Core Web Vitals fixes &amp; buyer-intent keyword architecture</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 border-t border-slate-200 pt-5">
                  <Link
                    href="/contact?service=seo-retainer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    <span>Book the 30-Day SEO Sprint</span>
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </article>

              <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors hover:border-blue-300 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                      <Target className="size-3.5 text-[#2563EB]" />
                      Tier 2 · Flat Monthly Fee
                    </span>
                    <span className="text-xs font-semibold text-[#475569]">Ongoing Retainer</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                    Monthly SEO + Paid Search Growth Retainer
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569] sm:text-base">
                    Compounding organic content paired with disciplined Google Search, Performance Max, and Meta Ads optimization—for one transparent monthly fee.
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5 text-sm text-[#0F172A]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Bottom-of-funnel SEO landing pages, blog guides &amp; local SEO</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Google Search &amp; Performance Max negative-keyword &amp; bid hygiene</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Meta Ads lead-gen campaigns synced with server-side CAPI signals</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
                      <span>Monthly lead-quality reporting (zero percentage-of-spend markup)</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
                  <Link
                    href="/contact?service=seo-retainer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    <span>Start a Flat-Fee Growth Retainer</span>
                    <ArrowUpRight className="size-4" />
                  </Link>
                  <Link
                    href="/services/web-analytics-tracking"
                    className="text-xs font-semibold text-[#475569] hover:text-[#2563EB]"
                  >
                    Conversion Tracking Setup →
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Proof Block */}
        <section aria-labelledby="seo-proof-heading" className="border-y border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <SectionBadge>
                  <TrendingUp className="size-3.5" />
                  Verified Growth Execution
                </SectionBadge>
                <h2 id="seo-proof-heading" className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                  Technical SEO &amp; Paid Search Execution in Production
                </h2>
              </div>
              <TrackedLink
                href="/work"
                eventName="case_study_click"
                eventParams={{ project_name: 'view_all_work' }}
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                <span>Explore full portfolio</span>
                <ArrowUpRight className="size-4" />
              </TrackedLink>
            </div>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#0F172A] sm:text-xl">
                  <TrackedLink
                    href="/case-studies/sims-college"
                    eventName="case_study_click"
                    eventParams={{ project_name: 'SIMS College' }}
                    className="hover:text-[#2563EB]"
                  >
                    Sushila Institute of Medical Sciences (www.sims.college)
                  </TrackedLink>
                </h3>
                <a
                  href="https://sims.college/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#2563EB]"
                >
                  Visit Live Site <ExternalLink className="size-3" />
                </a>
              </div>
              <p className="mt-3 text-sm leading-6 text-[#475569] sm:text-base">
                Executed a technical SEO sprint, regional keyword ranking program across Dehradun &amp; Uttarakhand, and restructured Google Search &amp; Performance Max campaigns tied directly to Next.js quick-apply admissions modals and verified GA4/GTM conversion events.
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold">
                <TrackedLink
                  href="/case-studies/sims-college"
                  eventName="case_study_click"
                  eventParams={{ project_name: 'SIMS College' }}
                  className="text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  View SIMS Case Study →
                </TrackedLink>
                <TrackedLink
                  href="/work"
                  eventName="case_study_click"
                  eventParams={{ project_name: 'view_all_work' }}
                  className="text-[#475569] hover:text-[#2563EB]"
                >
                  All Deployed Work →
                </TrackedLink>
                <Link href="/contact?service=seo-retainer" className="text-[#2563EB] hover:underline">
                  Request SEO &amp; Ads Audit →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section aria-labelledby="seo-faq-heading" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <SectionBadge>FAQs</SectionBadge>
              <h2 id="seo-faq-heading" className="mb-6 mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Technical SEO &amp; Ads Retainer FAQs
              </h2>
              <FAQAccordion faqs={seoAdsFaqs} />
              <p className="mt-6 border-t border-slate-200 pt-4 text-sm text-[#475569]">
                Need faster landing pages or clean conversion data before scaling ad spend? See our{' '}
                <Link href="/services/web-development" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                  Next.js web development builds
                </Link>{' '}
                and{' '}
                <Link href="/services/web-analytics-tracking" className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
                  GA4, GTM &amp; Meta CAPI conversion tracking setup
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <AuditCtaBand
          badge="Free 3-Minute AI & SEO Audit"
          title="Paying for search impressions or ad clicks that never turn into inquiries?"
          description="Request your free 3-minute AI Visibility & Local SEO video audit—or book a 15-minute Google Ads review."
          primaryLabel="Free SEO Audit"
          primaryHref="/#audit-form"
          secondaryLabel="Book 15-Min SEO & Ads Audit"
          secondaryHref="/contact?service=seo-retainer"
        />
      </main>
    </>
  );
}
