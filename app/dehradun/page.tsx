import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  MapPin,
  MessageSquare,
  Phone,
  Search,
} from 'lucide-react';
import PageContainer from '@/components/PageContainer';
import FAQAccordion from '@/components/FAQAccordion';
import {
  BreadcrumbJsonLd,
  createFAQStructuredData,
  JsonLd,
  ORGANIZATION_ID,
} from '@/components/JsonLd';
import { createMetadata, SITE_URL } from '@/lib/seo-config';

export const metadata = createMetadata('/dehradun');

const dehradunFaqs = [
  {
    question: 'How long does a custom Next.js website rebuild take for a Dehradun business or college?',
    answer:
      'Most corporate, clinic, and institutional Next.js rebuilds ship in two to four weeks. We handle URL and 301 redirect mapping, responsive UI, technical SEO setup, and GA4/GTM conversion tracking without taking your existing website offline.',
  },
  {
    question: 'Do you charge a flat monthly retainer or a percentage of ad spend?',
    answer:
      'We work on transparent, flat monthly retainers for technical SEO, local search, and Google/Meta Ads management rather than taking a percentage cut of your media budget. Your ad spend goes directly to Google or Meta.',
  },
  {
    question: 'How do local Dehradun SEO and Google Ads work together?',
    answer:
      'Google Search and Performance Max campaigns generate immediate inquiries for high-intent local searches across Dehradun and Uttarakhand, while technical SEO, Google Business Profile optimization, and fast Next.js landing pages build compounding organic rankings and lower cost per lead.',
  },
  {
    question: 'Can we meet in person in Dehradun or start via WhatsApp discovery?',
    answer:
      'Yes. Because our engineering studio is based in Dehradun, Uttarakhand, local founders, principals, and administrators can meet us in person or start with a quick 15-minute call or WhatsApp discovery session.',
  },
];

export default function DehradunPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Dehradun Web & SEO Agency', path: '/dehradun' },
  ];

  const dehradunServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Next.js Web Development, Technical SEO & Ads Retainers in Dehradun',
    serviceType: 'Web Development, Technical SEO, Google Ads & Conversion Tracking',
    description:
      'Dehradun-based web engineering and digital growth partner building fast Next.js websites, technical SEO, Google/Meta Ads, and GA4 tracking for local institutions & businesses.',
    url: `${SITE_URL}/dehradun`,
    provider: {
      '@id': ORGANIZATION_ID,
    },
    areaServed: [
      { '@type': 'City', name: 'Dehradun' },
      { '@type': 'AdministrativeArea', name: 'Uttarakhand' },
      { '@type': 'Country', name: 'India' },
    ],
  };

  return (
    <>
      <JsonLd data={dehradunServiceSchema} />
      <JsonLd data={createFAQStructuredData(dehradunFaqs)} />
      <BreadcrumbJsonLd items={breadcrumbs} />

      <PageContainer>
        {/* Hero */}
        <section className="text-left">
          <nav aria-label="Breadcrumbs" className="mb-2 flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#10A5B5]">Home</Link>
            <span>/</span>
            <span className="font-semibold text-[#0F2D54]">Dehradun</span>
          </nav>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#10A5B5]/30 bg-[#10A5B5]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0d8592]">
            <MapPin className="size-3.5" />
            Local Engineering &amp; Growth Partner · Dehradun, Uttarakhand
          </div>
          <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F2D54] sm:text-4xl lg:text-5xl">
            Next.js Web Development, SEO &amp; Conversion Tracking in Dehradun
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Built for Dehradun and Uttarakhand business owners, private colleges, schools, coaching institutes, hospitals, clinics, and hospitality brands that want an accountable local engineering partner—with in-person consultations in Dehradun and flat monthly retainers.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              href="/contact?service=local-growth"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2D54] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#143e74] sm:text-sm"
            >
              Schedule a Free Dehradun Growth &amp; Website Audit <ArrowRight className="size-3.5" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2D54] transition-colors hover:border-[#10A5B5] sm:text-sm"
            >
              View Regional Case Studies
            </Link>
          </div>
        </section>

        {/* Core Local Services Grid */}
        <section
          aria-label="Core Dehradun Services"
          className="my-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#10A5B5]/60 hover:shadow-md">
            <div>
              <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-slate-100 text-[#10A5B5]">
                <Code2 className="size-5" />
              </div>
              <h2 className="font-display text-base font-bold text-[#0F2D54] sm:text-lg">
                Custom Next.js Websites &amp; Institutional Portals
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Replace slow templates with{' '}
                <Link href="/services/web-development" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-2 hover:text-[#0d8592]">
                  custom Next.js website development
                </Link>{' '}
                and{' '}
                <Link href="/services/custom-software-erp" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-2 hover:text-[#0d8592]">
                  custom college and school ERP portals
                </Link>{' '}
                engineered for mobile speed and inquiry capture.
              </p>
            </div>
            <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>WordPress to Next.js Zero-Downtime Migrations</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>Campus Portals, Hotel PMS &amp; Custom CRMs</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#10A5B5]/60 hover:shadow-md">
            <div>
              <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-slate-100 text-[#10A5B5]">
                <Search className="size-5" />
              </div>
              <h2 className="font-display text-base font-bold text-[#0F2D54] sm:text-lg">
                Local SEO &amp; Google Search / Meta Ads Retainers
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Capture high-intent local buyers with{' '}
                <Link href="/services/seo-digital-marketing" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-2 hover:text-[#0d8592]">
                  technical SEO and Google Ads retainers
                </Link>
                , Google Business Profile optimization, and transparent flat monthly pricing.
              </p>
            </div>
            <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>Dehradun &amp; Uttarakhand Local Search Visibility</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>Flat Monthly Retainer (Zero % Ad Spend Markup)</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#10A5B5]/60 hover:shadow-md sm:col-span-2 lg:col-span-1">
            <div>
              <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-slate-100 text-[#10A5B5]">
                <Activity className="size-5" />
              </div>
              <h2 className="font-display text-base font-bold text-[#0F2D54] sm:text-lg">
                GA4, GTM &amp; Meta CAPI Lead Tracking
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Know which search queries and ads actually drive leads with{' '}
                <Link href="/services/web-analytics-tracking" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-2 hover:text-[#0d8592]">
                  GA4, GTM, and Meta CAPI conversion tracking setup
                </Link>{' '}
                covering forms, phone calls, and WhatsApp clicks.
              </p>
            </div>
            <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>Google Ads Enhanced Conversions</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#10A5B5]" />
                <span>Deduplicated Server-Side Meta CAPI</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Local Proof Section */}
        <section
          aria-labelledby="dehradun-proof-heading"
          className="my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0d8592]">
                Verified Regional Deployments
              </p>
              <h2 id="dehradun-proof-heading" className="mt-1 font-display text-xl font-bold text-[#0F2D54] sm:text-2xl">
                Dehradun &amp; Regional Institutions We Have Shipped For
              </h2>
            </div>
            <Link href="/work" className="text-xs font-semibold text-[#0F2D54] hover:text-[#0d8592] sm:text-sm">
              Explore all case studies →
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            <article className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-[#0F2D54]">
                  <Link href="/case-studies/sims-college" className="hover:text-[#0d8592]">
                    Sushila Institute of Medical Sciences
                  </Link>
                </h3>
                <a
                  href="https://sims.college/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-[#0F2D54]"
                >
                  sims.college <ExternalLink className="size-3" />
                </a>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Next.js App Router rebuild, technical SEO sprint, GA4/GTM tracking, and Google Ads restructuring for medical &amp; paramedical admissions.
              </p>
            </article>

            <article className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <h3 className="font-display text-sm font-bold text-[#0F2D54]">
                Mahadevi College of Pharmacy
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Custom Next.js institutional showcase and structured lead funnel guiding prospective pharmacy applicants directly to counselor inquiries.
              </p>
            </article>

            <article className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-[#0F2D54]">
                  <Link href="/case-studies/aspire-academy" className="hover:text-[#0d8592]">
                    Aspire Sports &amp; Defence Academy
                  </Link>
                </h3>
                <a
                  href="https://www.theaspireacademy.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-[#0F2D54]"
                >
                  theaspireacademy.in <ExternalLink className="size-3" />
                </a>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Mobile-first admissions portal for sports coaching and defence preparation with instant WhatsApp inquiry routing.
              </p>
            </article>
          </div>
        </section>

        {/* Local FAQs */}
        <section
          aria-labelledby="dehradun-faq-heading"
          className="my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <h2 id="dehradun-faq-heading" className="mb-5 font-display text-xl font-bold text-[#0F2D54] sm:text-2xl">
            Dehradun Web, SEO &amp; Growth Retainer FAQs
          </h2>
          <FAQAccordion faqs={dehradunFaqs} />
        </section>

        {/* Conversion CTA Banner */}
        <section className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-base font-bold text-[#0F2D54] sm:text-lg">
                Ready for an accountable local technical partner in Dehradun?
              </p>
              <p className="text-xs text-slate-600 sm:text-sm">
                Book an in-person coffee meeting in Dehradun or a 15-minute online website, SEO, and tracking audit.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/contact?service=local-growth"
                className="inline-flex items-center justify-center rounded-md bg-[#0F2D54] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#143e74] sm:text-sm"
              >
                Schedule a Free Dehradun Growth &amp; Website Audit <ArrowRight className="ml-1.5 size-3.5" />
              </Link>
              <a
                href="https://wa.me/919870871386?text=Hello%20The%20Software%20Lab,%20I%20would%20like%20to%20schedule%20a%20Dehradun%20website%20and%20growth%20audit."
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
