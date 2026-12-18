import Link from 'next/link';
import {
  Activity,
  ArrowUpRight,
  Bot,
  Building2,
  Code2,
  GraduationCap,
  Layers3,
  MapPin,
  Search,
  Target,
} from 'lucide-react';
import AiSummary from '@/components/AiSummary';
import AuditCtaBand from '@/components/ui/AuditCtaBand';
import InnerPageHero from '@/components/ui/InnerPageHero';
import SectionBadge from '@/components/ui/SectionBadge';
import { BreadcrumbJsonLd, JsonLd, ORGANIZATION_ID } from '@/components/JsonLd';
import { createMetadata, SITE_URL } from '@/lib/seo-config';

export const metadata = createMetadata('/services');

const coreGrowthCapabilities = [
  {
    title: 'Answer Engine Optimization (AEO) & SEO',
    description:
      'Get cited by ChatGPT, Perplexity, and Google AI Overviews while dominating local Google Maps and organic search.',
    href: '/services/seo-services',
    icon: Bot,
  },
  {
    title: 'Local SEO & Dehradun Growth Retainers',
    description:
      'Google Business Profile optimization, local citations, and technical SEO sprints built around daily phone calls and inquiries.',
    href: '/dehradun',
    icon: MapPin,
  },
  {
    title: 'Google Ads Management',
    description:
      'Flat monthly Search & Performance Max retainers with zero percentage-of-spend markup and verified lead attribution.',
    href: '/services/google-ads-management',
    icon: Target,
  },
  {
    title: 'GA4, GTM & Meta CAPI Conversion Tracking',
    description:
      'Clean server-side Meta Conversions API, GA4 key events, and Google Tag Manager tracking for forms, calls, and WhatsApp.',
    href: '/services/web-analytics-tracking',
    icon: Activity,
  },
] as const;

const engineeringCapabilities = [
  {
    title: 'Custom Next.js Web Development',
    description:
      'Sub-second Next.js web applications, institutional admissions portals, and zero-downtime WordPress to Next.js migrations.',
    href: '/services/web-development',
    icon: Building2,
  },
  {
    title: 'Custom Software & Hotel PMS',
    description:
      'Purpose-built operational portals, Hotel Property Management Systems (PMS), and internal workflow software.',
    href: '/services/custom-software-development',
    icon: Code2,
  },
  {
    title: 'Enterprise ERP Development',
    description:
      'Connected institutional and business ERP systems for admissions, fees, attendance, examinations, and reporting.',
    href: '/services/erp-development',
    icon: Layers3,
  },
  {
    title: 'CRM & SaaS Product Engineering',
    description:
      'WhatsApp-integrated lead CRMs and multi-tenant SaaS web applications built on TypeScript and PostgreSQL.',
    href: '/services/crm-development',
    icon: Search,
  },
] as const;

const industryAndSolutionLinks = [
  { label: 'Education & Healthcare Digital Portals', href: '/industries/education-healthcare', icon: GraduationCap },
  { label: 'Education Software Development', href: '/industries/education', icon: GraduationCap },
  { label: 'Healthcare Digital Solutions', href: '/industries/healthcare', icon: Activity },
  { label: 'Business Automation Software', href: '/industries/business-automation', icon: Layers3 },
  { label: 'School Management Software', href: '/solutions/school-management-software', icon: Building2 },
  { label: 'College ERP Software (NEP 2020 & NAAC)', href: '/solutions/college-erp-software', icon: GraduationCap },
] as const;

export default function ServicesHubPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'All Capabilities', path: '/services' },
  ];

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'All Capabilities — SEO, AEO, Next.js Web Development, ERP & Analytics',
    description:
      'Complete directory of SEO, Answer Engine Optimization (AEO), Google Ads, GA4 tracking, Next.js web development, and custom ERP/CRM/SaaS capabilities from Software Lab.',
    url: `${SITE_URL}/services`,
    provider: { '@id': ORGANIZATION_ID },
  };

  return (
    <>
      <JsonLd data={collectionSchema} />
      <BreadcrumbJsonLd items={breadcrumbs} />

      <main className="overflow-x-clip bg-white text-[#0F172A]">
        <InnerPageHero
          title="SEO, AI Search (AEO) & Engineering Capabilities"
          description="Our flagship focus is helping Dehradun colleges, clinics, and academies capture high-intent leads through SEO & Answer Engine Optimization (AEO). Explore our complete directory of search, paid acquisition, analytics, and custom software engineering services."
          primaryCta={{ label: 'Free SEO Audit', href: '/#audit-form' }}
          secondaryCta={{ label: 'Explore Deployed Work', href: '/work' }}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'All Capabilities' },
          ]}
        />

        {/* Quick Summary (SSR AEO Block) */}
        <div className="bg-white pt-10 sm:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AiSummary
              title="Software Lab Capabilities Overview"
              summary="Software Lab is a Dehradun-based SEO and Answer Engine Optimization (AEO) agency backed by senior Next.js web engineering. We help colleges, clinics, academies, and businesses capture daily local leads from Google, Maps, and AI search—plus build custom ERPs, CRMs, and GA4 attribution systems."
              bullets={[
                'Flagship Growth: Answer Engine Optimization (AEO), Local SEO, Google Maps Top 3, and flat-fee Google Ads.',
                'Web & Tracking: Sub-second Next.js builds, WordPress migrations, and server-side GA4, GTM & Meta CAPI setups.',
                'Custom Software: Institutional College/School ERPs, Hotel PMS, WhatsApp-integrated CRMs, and SaaS platforms.',
                'How to Start: Begin with a Free SEO Audit with zero 12-month lock-in contracts.',
              ]}
            />
          </div>
        </div>

        {/* Growth & AEO Capabilities */}
        <section aria-labelledby="growth-capabilities-heading" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 id="growth-capabilities-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
              SEO, AI Search (AEO) &amp; Performance Marketing
            </h2>
            <SectionBadge className="mt-3">Core Flagship Growth</SectionBadge>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {coreGrowthCapabilities.map(({ title, description, href, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-all hover:border-blue-300 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="inline-flex size-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                      <Icon aria-hidden="true" className="size-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#475569]">{description}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                    <span>Explore</span>
                    <ArrowUpRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold">
              <Link
                href="/blog/whatsapp-call-form-conversion-tracking-ga4-gtm"
                className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-blue-700 transition-colors hover:bg-blue-100"
              >
                Track WhatsApp, Call &amp; Form Leads in GA4 →
              </Link>
              <Link
                href="/blog/ga4-gtm-conversion-tracking-for-b2b-lead-generation"
                className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-blue-700 transition-colors hover:bg-blue-100"
              >
                B2B GA4, GTM &amp; Meta CAPI Setup Guide →
              </Link>
            </div>
          </div>
        </section>

        {/* Engineering Capabilities */}
        <section aria-labelledby="engineering-capabilities-heading" className="border-y border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 id="engineering-capabilities-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
              Next.js Web Development, Custom Software &amp; ERP Engineering
            </h2>
            <SectionBadge className="mt-3">Engineering Studio</SectionBadge>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {engineeringCapabilities.map(({ title, description, href, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-blue-300 hover:shadow-md"
                >
                  <div>
                    <div className="inline-flex size-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                      <Icon aria-hidden="true" className="size-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#475569]">{description}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                    <span>Explore</span>
                    <ArrowUpRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold">
              <Link
                href="/case-studies/college-portal"
                className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-blue-700 transition-colors hover:bg-blue-100"
              >
                University &amp; College ERP Portal Case Study →
              </Link>
              <Link
                href="/services/custom-software-erp"
                className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-blue-700 transition-colors hover:bg-blue-100"
              >
                Institutional ERP &amp; Hotel PMS Overview →
              </Link>
              <Link
                href="/services/saas-development"
                className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-blue-700 transition-colors hover:bg-blue-100"
              >
                Multi-Tenant SaaS Development →
              </Link>
              <Link
                href="/services/seo-digital-marketing"
                className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-blue-700 transition-colors hover:bg-blue-100"
              >
                SEO &amp; Paid Search Retainers →
              </Link>
              <Link
                href="/services/analytics-conversion-tracking"
                className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-blue-700 transition-colors hover:bg-blue-100"
              >
                Analytics &amp; Measurement Guide →
              </Link>
            </div>
          </div>
        </section>

        {/* Industries & Solutions */}
        <section aria-labelledby="industries-solutions-heading" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 id="industries-solutions-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
              Industries &amp; Dedicated Software Solutions
            </h2>
            <SectionBadge className="mt-3">Verticals &amp; Platforms</SectionBadge>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {industryAndSolutionLinks.map(({ label, href, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-blue-300 hover:bg-white hover:text-[#2563EB]"
                >
                  <span className="flex items-center gap-3">
                    <Icon aria-hidden="true" className="size-4 shrink-0 text-[#2563EB]" />
                    <span>{label}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-[#2563EB] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <AuditCtaBand
          title="Want to know what Google & ChatGPT say about your business?"
          description="Request your free 3-minute AI & Local SEO visibility breakdown—no sales pitch, just clear actionable fixes."
          primaryLabel="Free SEO Audit"
          primaryHref="/#audit-form"
          secondaryLabel="Talk to Our Team"
          secondaryHref="/contact"
        />
      </main>
    </>
  );
}
