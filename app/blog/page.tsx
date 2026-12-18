import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import AiSummary from '@/components/AiSummary';
import AuditCtaBand from '@/components/ui/AuditCtaBand';
import InnerPageHero from '@/components/ui/InnerPageHero';
import SectionBadge from '@/components/ui/SectionBadge';
import FAQAccordion from '@/components/FAQAccordion';
import { BreadcrumbJsonLd, createFAQStructuredData, JsonLd, ORGANIZATION_ID } from '@/components/JsonLd';
import { createMetadata, SITE_URL } from '@/lib/seo-config';
import { BLOG_POSTS } from '@/lib/blog-posts';

export const metadata = createMetadata('/blog');

const blogFaqs = [
  {
    question: 'What topics does the Software Lab blog cover?',
    answer:
      'Current articles discuss website technology choices, education and healthcare enquiries, SEO, Google Ads, GA4 and Google Tag Manager.',
  },
  {
    question: 'Who are the articles written for?',
    answer:
      'The guides are intended for institutional and business teams evaluating web development, software and digital growth work.',
  },
  {
    question: 'Can I discuss an article topic with the team?',
    answer: 'Yes. Use the contact page to describe your question or project requirements.',
  },
];

export default function BlogPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog & Insights', path: '/blog' },
  ];

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Next.js Performance, Technical SEO & GA4 Tracking Guides',
    description:
      'Actionable guides on Next.js speed optimization, technical SEO, and GA4/GTM conversion tracking for B2B lead generation and institutional growth.',
    url: `${SITE_URL}/blog`,
    publisher: {
      '@id': ORGANIZATION_ID,
    },
  };
  const faqSchema = createFAQStructuredData(blogFaqs);

  return (
    <>
      <JsonLd data={blogSchema} />
      <JsonLd data={faqSchema} />
      <BreadcrumbJsonLd items={breadcrumbs} />

      <main className="overflow-x-clip bg-white text-[#0F172A]">
        <InnerPageHero
          title="Actionable Guides on SEO, AEO, Next.js & GA4 Tracking"
          description="Field notes for Dehradun and Indian founders, college directors, and clinic leaders covering WordPress to Next.js migration, technical SEO, Google Ads retainers, and GA4, GTM & Meta CAPI conversion tracking."
          primaryCta={{ label: 'Free SEO Audit', href: '/#audit-form' }}
          secondaryCta={{ label: 'Explore All Services', href: '/services' }}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Blog' },
          ]}
        />

        {/* Quick Summary (SSR AEO Block) */}
        <div className="bg-white pt-10 sm:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AiSummary
              title="Software Lab Guides Summary"
              summary="The Software Lab blog publishes technical implementation guides for Dehradun and pan-India business leaders, college directors, and marketing teams. Topics cover Answer Engine Optimization (AEO), technical SEO, WordPress to Next.js migrations, and GA4, GTM & Meta CAPI attribution."
              bullets={[
                'Core Topics: SEO & Google Ads for admissions/clinics, Next.js speed migrations, and GA4/GTM/Meta CAPI tracking.',
                'Written By: Software Lab engineering and growth practitioners in Dehradun, India.',
                'Grounded in Production: Reflects architecture used across SIMS College and Aspire Academy.',
                'Next Step: Request a Free SEO Audit to apply these checklists to your website.',
              ]}
            />
          </div>
        </div>

        {/* Articles Grid */}
        <section aria-label="Recent Articles" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
              Latest Playbooks &amp; Technical Deep Dives
            </h2>
            <SectionBadge className="mt-3">Insights &amp; Guides</SectionBadge>

            <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold">
              <Link
                href="/services/erp-development"
                className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-blue-700 transition-colors hover:bg-blue-100"
              >
                Explore Custom ERP Development Services →
              </Link>
              <Link
                href="/case-studies/college-portal"
                className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-blue-700 transition-colors hover:bg-blue-100"
              >
                University &amp; College Portal Case Study →
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {BLOG_POSTS.map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-all hover:border-blue-300 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <time className="font-mono text-xs font-medium text-slate-500" dateTime={post.publishedAt}>
                      {new Date(`${post.publishedAt}T12:00:00Z`).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        timeZone: 'UTC',
                      })}
                    </time>
                    <h3 className="mt-2.5 font-display text-lg font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#475569] line-clamp-3">
                      {post.description}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-slate-200 pt-4">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      <span>Read article</span>
                      <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section aria-labelledby="blog-faq-heading" className="border-t border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 id="blog-faq-heading" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Questions About Our Guides
              </h2>
              <SectionBadge className="mb-6 mt-3">Blog FAQs</SectionBadge>
              <FAQAccordion faqs={blogFaqs} />
            </div>
          </div>
        </section>

        <AuditCtaBand
          title="Have questions or need hands-on SEO & tracking guidance?"
          description="Request a free 3-minute AI Visibility & Local SEO audit or connect directly with our engineering team."
          primaryLabel="Free SEO Audit"
          primaryHref="/#audit-form"
          secondaryLabel="Contact Engineers"
          secondaryHref="/contact"
        />
      </main>
    </>
  );
}
