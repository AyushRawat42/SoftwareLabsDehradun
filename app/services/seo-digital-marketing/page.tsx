import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  Phone,
  Search,
  Target,
  TrendingUp,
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

      <PageContainer>
        {/* Hero */}
        <section className="text-left">
          <nav aria-label="Breadcrumbs" className="mb-2 flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#10A5B5]">Home</Link>
            <span>/</span>
            <span className="font-semibold text-[#0F2D54]">Technical SEO &amp; Google Ads</span>
          </nav>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#10A5B5]/30 bg-[#10A5B5]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0d8592]">
            Flat Monthly Retainers · Zero % Ad-Spend Markup
          </div>
          <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F2D54] sm:text-4xl lg:text-5xl">
            Compound Qualified Organic &amp; Paid Search Leads—On Flat Monthly Retainers
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Software Lab helps Indian and global B2B, education, healthcare, and service organizations turn Google Search, technical SEO, and Google &amp; Meta Ads into qualified inquiries—backed by{' '}
            <Link href="/services/web-development" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              fast Next.js landing pages
            </Link>{' '}
            and{' '}
            <Link href="/services/web-analytics-tracking" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
              GA4, GTM &amp; Meta CAPI conversion tracking
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              href="/contact?service=seo-retainer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2D54] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#143e74] sm:text-sm"
            >
              Book Free 15-Min SEO &amp; Ads Audit <ArrowRight className="size-3.5" />
            </Link>
            <Link
              href="/dehradun"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2D54] transition-colors hover:border-[#10A5B5] sm:text-sm"
            >
              Dehradun Local Growth Page
            </Link>
          </div>
        </section>

        {/* Two Productized Engagement Tiers */}
        <section aria-labelledby="seo-tiers-heading" className="my-6">
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0d8592]">
              Productized Engagement Tiers
            </p>
            <h2 id="seo-tiers-heading" className="mt-1 font-display text-xl font-bold text-[#0F2D54] sm:text-2xl">
              Technical SEO Sprints &amp; Flat-Fee Growth Retainers
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Tier 1 */}
            <article className="flex flex-col justify-between rounded-xl border-2 border-[#10A5B5]/50 bg-white p-5 shadow-xs transition-all hover:border-[#10A5B5] hover:shadow-md sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10A5B5]/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0d8592]">
                    <Search className="size-3.5" />
                    Tier 1 · Entry Offer
                  </span>
                  <span className="text-xs font-semibold text-[#0F2D54]">30-Day Sprint</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0F2D54] sm:text-xl">
                  30-Day Technical SEO &amp; Search Visibility Sprint
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  A fixed-scope 30-day overhaul fixing indexation, canonicals, structured schema, and CTR bottlenecks holding back your commercial pages.
                </p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700 sm:text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Full Google Search Console, crawl &amp; canonical hygiene audit</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>CTR-focused metadata rewrite &amp; contextual internal linking mesh</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Organization, Service &amp; FAQPage JSON-LD schema implementation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Core Web Vitals fixes &amp; buyer-intent keyword architecture</span>
                  </li>
                </ul>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100">
                <Link
                  href="/contact?service=seo-retainer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D54] hover:text-[#0d8592] sm:text-sm"
                >
                  Book the 30-Day SEO Sprint <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </article>

            {/* Tier 2 */}
            <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#0F2D54]/50 hover:shadow-md sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F2D54]/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0F2D54]">
                    <Target className="size-3.5" />
                    Tier 2 · Flat Monthly Fee
                  </span>
                  <span className="text-xs font-semibold text-slate-600">Ongoing Retainer</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0F2D54] sm:text-xl">
                  Monthly SEO + Paid Search Growth Retainer
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Compounding organic content paired with disciplined Google Search, Performance Max, and Meta Ads optimization—for one transparent monthly fee.
                </p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700 sm:text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Bottom-of-funnel SEO landing pages, blog guides &amp; local SEO</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Google Search &amp; Performance Max negative-keyword &amp; bid hygiene</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Meta Ads lead-gen campaigns synced with server-side CAPI signals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#10A5B5]" />
                    <span>Monthly lead-quality reporting (zero percentage-of-spend markup)</span>
                  </li>
                </ul>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <Link
                  href="/contact?service=seo-retainer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D54] hover:text-[#0d8592] sm:text-sm"
                >
                  Start a Flat-Fee Growth Retainer <ArrowRight className="size-3.5" />
                </Link>
                <Link
                  href="/services/web-analytics-tracking"
                  className="text-xs font-medium text-slate-600 hover:text-[#0F2D54]"
                >
                  Conversion Tracking Setup →
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* Mid-Page Audit CTA */}
        <section
          aria-label="Free SEO and Ads Audit"
          className="my-6 rounded-xl border-2 border-[#10A5B5]/40 bg-gradient-to-br from-[#0F2D54] to-[#0A1729] p-5 text-white shadow-sm sm:p-6"
        >
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#8de4e9]">
                Free 15-Minute SEO &amp; Ads Audit
              </p>
              <p className="mt-1 font-display text-lg font-bold sm:text-xl">
                Paying for search impressions or ad clicks that never turn into inquiries?
              </p>
              <p className="mt-1 max-w-2xl text-xs text-slate-200 sm:text-sm">
                We will review your Google Search Console queries, wasted search terms, and landing-page conversion paths in 15 minutes.
              </p>
            </div>
            <Link
              href="/contact?service=seo-retainer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#10A5B5] px-4 py-2.5 text-xs font-semibold text-[#082c19] transition-colors hover:bg-[#19b7c8] sm:text-sm"
            >
              Book 15-Min SEO &amp; Ads Audit <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </section>

        {/* Proof Block */}
        <section
          aria-labelledby="seo-proof-heading"
          className="my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#10A5B5]/30 bg-[#10A5B5]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0d8592]">
                <TrendingUp className="size-3.5" />
                Verified Growth Execution
              </div>
              <h2
                id="seo-proof-heading"
                className="mt-3 font-display text-xl font-bold tracking-tight text-[#0F2D54] sm:text-2xl"
              >
                Technical SEO &amp; Paid Search Execution in Production
              </h2>
            </div>
            <Link href="/work" className="text-xs font-semibold text-[#0F2D54] hover:text-[#0d8592] sm:text-sm">
              Explore full portfolio →
            </Link>
          </div>

          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-[#0F2D54] sm:text-lg">
                <Link href="/case-studies/sims-college" className="hover:text-[#0d8592]">
                  Sushila Institute of Medical Sciences (www.sims.college)
                </Link>
              </h3>
              <a
                href="https://sims.college/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0F2D54]"
              >
                Visit Live Site <ExternalLink className="size-3" />
              </a>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Executed a technical SEO sprint, regional keyword ranking program across Dehradun &amp; Uttarakhand, and restructured Google Search &amp; Performance Max campaigns tied directly to Next.js quick-apply admissions modals and verified GA4/GTM conversion events.
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold">
              <Link href="/case-studies/sims-college" className="text-[#0F2D54] hover:text-[#0d8592]">
                View SIMS Case Study →
              </Link>
              <Link href="/work" className="text-[#0F2D54] hover:text-[#0d8592]">
                All Deployed Work →
              </Link>
              <Link href="/contact?service=seo-retainer" className="text-[#0d8592] hover:underline">
                Request SEO &amp; Ads Audit
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs + Cross-Links */}
        <section aria-labelledby="seo-faq-heading" className="my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <h2 id="seo-faq-heading" className="mb-4 font-display text-xl font-bold text-[#0F2D54] sm:text-2xl">
            Technical SEO &amp; Ads Retainer FAQs
          </h2>
          <FAQAccordion faqs={seoAdsFaqs} />
          <p className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-600 sm:text-sm">
            Need faster landing pages or clean conversion data before scaling ad spend? See our{' '}
            <Link href="/services/web-development" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-2 hover:text-[#0d8592]">
              Next.js web development builds
            </Link>{' '}
            and{' '}
            <Link href="/services/web-analytics-tracking" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-2 hover:text-[#0d8592]">
              GA4, GTM &amp; Meta CAPI conversion tracking setup
            </Link>
            .
          </p>
        </section>

        {/* Bottom CTA Banner */}
        <section className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-base font-bold text-[#0F2D54] sm:text-lg">
                Start with a Free 15-Minute SEO &amp; Google Ads Audit
              </p>
              <p className="text-xs text-slate-600 sm:text-sm">
                Flat monthly retainers built around qualified leads—no vanity metrics or spend markups.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/contact?service=seo-retainer"
                className="inline-flex items-center justify-center rounded-md bg-[#0F2D54] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#143e74] sm:text-sm"
              >
                Free 15-Min SEO Audit <ArrowRight className="ml-1.5 size-3.5" />
              </Link>
              <a
                href="https://wa.me/919870871386?text=Hello%20Software%20Lab,%20I%20would%20like%20an%20SEO%20and%20Google%20Ads%20audit."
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
