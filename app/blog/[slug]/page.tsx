import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Sparkles } from 'lucide-react';
import AiSummary from '@/components/AiSummary';
import AuditCtaBand from '@/components/ui/AuditCtaBand';
import InnerPageHero from '@/components/ui/InnerPageHero';
import SectionBadge from '@/components/ui/SectionBadge';
import FAQAccordion from '@/components/FAQAccordion';
import { BreadcrumbJsonLd, createFAQStructuredData, JsonLd, ORGANIZATION_ID } from '@/components/JsonLd';
import { createArticleMetadata, SITE_URL } from '@/lib/seo-config';
import { BLOG_POSTS } from '@/lib/blog-posts';

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return BLOG_POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return { title: 'Article not found' };
  }

  return createArticleMetadata({
    title: post.title,
    metaTitle: post.metaTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const publishedDate = new Date(`${post.publishedAt}T12:00:00Z`).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  const articleSchema = {
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@id': ORGANIZATION_ID,
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  const usesArticleFaqGraph =
    post.slug === 'college-erp-software-development-company-guide' ||
    post.slug === 'wordpress-to-nextjs-migration-services-guide' ||
    post.slug === 'conversion-tracking-services-india-guide' ||
    post.slug === 'school-management-software-development-guide' ||
    post.slug === 'google-ads-management-company-guide';
  const articleFaqGraphSchema = usesArticleFaqGraph
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          {
            ...articleSchema,
            '@type': 'Article',
            url: `${SITE_URL}/blog/${post.slug}`,
            author: {
              '@type': 'Organization',
              name: 'Software Lab',
            },
            publisher: {
              '@type': 'Organization',
              name: 'Software Lab',
            },
          },
          {
            '@type': 'FAQPage',
            mainEntity: post.faqs.map(({ question, answer }) => ({
              '@type': 'Question',
              name: question,
              acceptedAnswer: { '@type': 'Answer', text: answer },
            })),
          },
        ],
      }
    : null;

  return (
    <>
      {articleFaqGraphSchema ? (
        <JsonLd data={articleFaqGraphSchema} />
      ) : (
        <>
          <BreadcrumbJsonLd items={breadcrumbs} />
          <JsonLd data={createFAQStructuredData(post.faqs)} />
          <JsonLd data={{ '@context': 'https://schema.org', ...articleSchema }} />
        </>
      )}

      <main className="overflow-x-clip bg-white text-[#0F172A]">
        <InnerPageHero
          title={post.title}
          description={post.directAnswer ?? post.description}
          meta={
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-300">
              <span>By {post.author}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedAt}>{publishedDate}</time>
              {post.readTime ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="rounded-full border border-[#38BDF8]/30 bg-white/10 px-2.5 py-0.5 text-[#38BDF8]">
                    {post.readTime}
                  </span>
                </>
              ) : null}
            </div>
          }
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Blog', href: '/blog' },
            { label: post.title },
          ]}
        />

        <article className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Link
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] hover:text-[#2563EB]"
              href="/blog"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              <span>All articles</span>
            </Link>

            <div className="mb-10 mt-8">
              <AiSummary
                title="Key Takeaways"
                summary={post.takeaways.summary}
                bullets={post.takeaways.bullets}
              />
            </div>

            <div className="space-y-10">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph) => (
                    <p className="mt-4 leading-8 text-[#475569]" key={paragraph}>
                      {paragraph}
                    </p>
                  ))}

                  {section.subsections ? (
                    <div className="mt-6 space-y-6">
                      {section.subsections.map((sub) => (
                        <div key={sub.heading}>
                          <h3 className="font-display text-xl font-bold text-[#0F172A]">{sub.heading}</h3>
                          {sub.paragraphs.map((paragraph) => (
                            <p className="mt-3 leading-8 text-[#475569]" key={paragraph}>
                              {paragraph}
                            </p>
                          ))}
                          {sub.points ? (
                            <ul className="mt-4 space-y-2.5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                              {sub.points.map((point) => (
                                <li key={point} className="text-sm leading-6 text-[#0F172A]">
                                  {point}
                                </li>
                              ))}
                            </ul>
                          ) : null}
                          {sub.links && sub.links.length > 0 ? (
                            <p className="mt-4 text-sm leading-7 text-[#475569]">
                              Related:{' '}
                              {sub.links.map((link, idx) => (
                                <span key={link.href}>
                                  {idx > 0 ? ' · ' : ''}
                                  <Link
                                    href={link.href}
                                    className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]"
                                  >
                                    {link.label}
                                  </Link>
                                </span>
                              ))}
                            </p>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {section.points ? (
                    <ul className="mt-5 space-y-2.5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                      {section.points.map((point) => (
                        <li key={point} className="text-sm leading-6 text-[#0F172A]">
                          {point}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {section.table ? (
                    <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
                      <table className="min-w-[720px] w-full border-collapse text-left text-sm">
                        <thead className="bg-[#0B1B34] text-white">
                          <tr>
                            {section.table.headers.map((header) => (
                              <th key={header} scope="col" className="px-4 py-3 font-semibold">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row, rowIndex) => (
                            <tr key={rowIndex} className="border-t border-slate-200">
                              {row.map((cell, cellIndex) => (
                                <td
                                  key={cellIndex}
                                  className="px-4 py-3 leading-6 text-[#475569]"
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}

                  {section.callout ? (
                    <div className="mt-6 rounded-2xl border-l-4 border-[#2563EB] bg-blue-50/70 p-5 sm:p-6">
                      <p className="font-display text-base font-bold text-[#0F172A]">
                        {section.callout.title}
                      </p>
                      <p className="mt-1.5 text-sm leading-6 text-[#475569]">
                        {section.callout.body}
                      </p>
                    </div>
                  ) : null}

                  {section.links && section.links.length > 0 ? (
                    <p className="mt-5 text-sm leading-7 text-[#475569]">
                      Related:{' '}
                      {section.links.map((link, idx) => (
                        <span key={link.href}>
                          {idx > 0 ? ' · ' : ''}
                          <Link
                            href={link.href}
                            className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]"
                          >
                            {link.label}
                          </Link>
                        </span>
                      ))}
                    </p>
                  ) : null}
                </section>
              ))}
            </div>

            {/* Inline Dark-Navy Audit CTA Card */}
            <section
              aria-label="Conversion and implementation audit"
              className="mt-12 rounded-3xl border border-[#38BDF8]/30 bg-[#0B1B34] p-6 text-white shadow-xl sm:p-8"
            >
              <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                {post.auditCta.heading}
              </h2>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#38BDF8]">
                <Sparkles aria-hidden="true" className="size-3.5" />
                {post.auditCta.badge}
              </span>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                {post.auditCta.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={post.auditCta.primaryHref}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <span>{post.auditCta.primaryLabel}</span>
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
                <Link
                  href={post.auditCta.secondaryHref}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#38BDF8]/60 hover:bg-white/10"
                >
                  <span>{post.auditCta.secondaryLabel}</span>
                </Link>
              </div>
            </section>

            {/* Related Capabilities */}
            <section aria-labelledby="related-services-heading" className="mt-10 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <h2 id="related-services-heading" className="font-display text-xl font-bold text-[#0F172A]">
                Related Capabilities &amp; Guides
              </h2>
              <SectionBadge className="mt-3">Implementation</SectionBadge>
              <ul className="mt-4 space-y-3">
                {post.relatedLinks.map((item) => (
                  <li key={item.href} className="text-sm leading-6 text-[#475569]">
                    <Link
                      href={item.href}
                      className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]"
                    >
                      {item.label}
                    </Link>
                    {' — '}
                    {item.context}
                  </li>
                ))}
              </ul>
            </section>

            {/* Article FAQs */}
            <section aria-labelledby="article-faq-heading" className="mt-10 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <h2 id="article-faq-heading" className="font-display text-2xl font-bold text-[#0F172A]">
                Frequently Asked Questions
              </h2>
              <SectionBadge className="mb-6 mt-3">FAQs</SectionBadge>
              <FAQAccordion faqs={post.faqs} questionsAsHeadings />
            </section>
          </div>
        </article>

        <AuditCtaBand
          title="Have a project or SEO growth goal in mind?"
          description="Request your free 3-minute AI Visibility & Local SEO video audit or talk directly with Software Lab."
          primaryLabel="Free SEO Audit"
          primaryHref="/#audit-form"
          secondaryLabel="Contact Our Team"
          secondaryHref="/contact"
        />
      </main>
    </>
  );
}
