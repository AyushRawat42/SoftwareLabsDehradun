import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  Bot,
  Building2,
  Code2,
  GraduationCap,
  Layers3,
  MapPin,
  Search,
  Target,
} from 'lucide-react';
import PageContainer from '@/components/PageContainer';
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

      <PageContainer>
        <section className="text-left">
          <nav aria-label="Breadcrumbs" className="mb-2 flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#10A5B5]">Home</Link>
            <span>/</span>
            <span className="font-semibold text-[#0F2D54]">All Capabilities</span>
          </nav>
          <span className="inline-flex items-center rounded-full border border-[#10A5B5]/30 bg-[#10A5B5]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0d8592]">
            Full Capability Directory · Dehradun &amp; Pan-India
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
            SEO, AI Search (AEO) &amp; Engineering Capabilities
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Our flagship focus is helping Dehradun colleges, clinics, and academies capture high-intent leads through SEO &amp; Answer Engine Optimization (AEO). Below is our complete directory of search, paid acquisition, analytics, and custom software engineering services.
          </p>
        </section>

        <section aria-labelledby="growth-capabilities-heading" className="my-8">
          <h2 id="growth-capabilities-heading" className="font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
            SEO, AI Search (AEO) &amp; Performance Marketing
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreGrowthCapabilities.map(({ title, description, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#10A5B5] hover:shadow-md"
              >
                <div>
                  <Icon aria-hidden="true" className="size-6 text-[#0d8592]" />
                  <h3 className="mt-3 font-display text-base font-bold text-[#0F172A] group-hover:text-[#0d8592]">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">{description}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2D54]">
                  Explore <ArrowRight aria-hidden="true" className="size-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="engineering-capabilities-heading" className="my-8">
          <h2 id="engineering-capabilities-heading" className="font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
            Next.js Web Development, Custom Software &amp; ERP Engineering
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {engineeringCapabilities.map(({ title, description, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#10A5B5] hover:shadow-md"
              >
                <div>
                  <Icon aria-hidden="true" className="size-6 text-[#0F2D54]" />
                  <h3 className="mt-3 font-display text-base font-bold text-[#0F172A] group-hover:text-[#0d8592]">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">{description}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2D54]">
                  Explore <ArrowRight aria-hidden="true" className="size-3.5" />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium text-slate-600">
            <Link href="/services/custom-software-erp" className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 hover:border-[#10A5B5] hover:text-[#0F2D54]">
              Institutional ERP &amp; Hotel PMS Overview →
            </Link>
            <Link href="/services/saas-development" className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 hover:border-[#10A5B5] hover:text-[#0F2D54]">
              Multi-Tenant SaaS Development →
            </Link>
            <Link href="/services/seo-digital-marketing" className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 hover:border-[#10A5B5] hover:text-[#0F2D54]">
              SEO &amp; Paid Search Retainers →
            </Link>
            <Link href="/services/analytics-conversion-tracking" className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 hover:border-[#10A5B5] hover:text-[#0F2D54]">
              Analytics &amp; Measurement Guide →
            </Link>
          </div>
        </section>

        <section aria-labelledby="industries-solutions-heading" className="my-8 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
          <h2 id="industries-solutions-heading" className="font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
            Industries &amp; Dedicated Software Solutions
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {industryAndSolutionLinks.map(({ label, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-4 text-sm font-semibold text-[#0F2D54] transition-colors hover:border-[#10A5B5] hover:text-[#0d8592]"
              >
                <span className="flex items-center gap-2.5">
                  <Icon aria-hidden="true" className="size-4 shrink-0 text-[#0d8592]" />
                  {label}
                </span>
                <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-xl bg-[#0F172A] p-6 text-white sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-xl font-bold sm:text-2xl">
                Want to know what Google &amp; ChatGPT say about your business?
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Request your free 3-minute AI &amp; Local SEO visibility breakdown.
              </p>
            </div>
            <Link
              href="/#audit-form"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#10A5B5] px-5 py-3 text-sm font-semibold text-[#082c19] transition-colors hover:bg-[#19b7c8]"
            >
              Get Free AI Audit <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </section>
      </PageContainer>
    </>
  );
}
