import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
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
    '@context': 'https://schema.org',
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

  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <article>
        <Link className="text-sm font-semibold text-[#0F2D54] hover:text-[#10A5B5]" href="/blog">
          ← All articles
        </Link>
        <header className="mt-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#10A5B5]">Insights &amp; guides</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0F2D54] sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">{post.description}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <span>By {post.author}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedAt}>{publishedDate}</time>
            {post.readTime ? (
              <>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </>
            ) : null}
          </div>
        </header>

        <div className="mt-10 space-y-8">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-bold text-[#0F2D54]">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p className="mt-3 leading-8 text-slate-600" key={paragraph}>
                  {paragraph}
                </p>
              ))}
              {section.subsections ? (
                <div className="mt-6 space-y-6">
                  {section.subsections.map((sub) => (
                    <div key={sub.heading}>
                      <h3 className="font-display text-xl font-bold text-[#0F2D54]">{sub.heading}</h3>
                      {sub.paragraphs.map((paragraph) => (
                        <p className="mt-2.5 leading-8 text-slate-600" key={paragraph}>
                          {paragraph}
                        </p>
                      ))}
                      {sub.points ? (
                        <ul className="mt-3 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
                          {sub.points.map((point) => (
                            <li key={point} className="text-sm leading-6 text-slate-700">
                              {point}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : null}
              {section.points ? (
                <ul className="mt-4 space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-5">
                  {section.points.map((point) => (
                    <li key={point} className="text-sm leading-6 text-slate-700">
                      {point}
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.callout ? (
                <div className="mt-5 rounded-xl border-l-4 border-[#10A5B5] bg-slate-50 p-5">
                  <p className="font-display text-base font-bold text-[#0F2D54]">{section.callout.title}</p>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{section.callout.body}</p>
                </div>
              ) : null}
              {section.links && section.links.length > 0 ? (
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Related:{' '}
                  {section.links.map((link, idx) => (
                    <span key={link.href}>
                      {idx > 0 ? ' · ' : ''}
                      <Link
                        href={link.href}
                        className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]"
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

        {/* Inline Audit CTA Card */}
        <section
          aria-label="Conversion and implementation audit"
          className="mt-10 rounded-xl border-2 border-[#10A5B5]/40 bg-gradient-to-br from-[#0F2D54] to-[#0A1729] p-6 text-white shadow-sm sm:p-8"
        >
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8de4e9]">
            {post.auditCta.badge}
          </p>
          <h2 className="mt-2 font-display text-xl font-bold sm:text-2xl">
            {post.auditCta.heading}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-200">
            {post.auditCta.description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href={post.auditCta.primaryHref}
              className="inline-flex items-center rounded-md bg-[#10A5B5] px-4 py-2.5 text-sm font-semibold text-[#082c19] transition-colors hover:bg-[#19b7c8]"
            >
              {post.auditCta.primaryLabel} →
            </Link>
            <Link
              href={post.auditCta.secondaryHref}
              className="inline-flex items-center rounded-md border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              {post.auditCta.secondaryLabel}
            </Link>
          </div>
        </section>

        {/* Contextual Service Links */}
        <section aria-labelledby="related-services-heading" className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
          <h2 id="related-services-heading" className="font-display text-lg font-bold text-[#0F2D54]">
            Related Capabilities &amp; Implementation
          </h2>
          <ul className="mt-4 space-y-3">
            {post.relatedLinks.map((item) => (
              <li key={item.href} className="text-sm leading-6 text-slate-600">
                <Link
                  href={item.href}
                  className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]"
                >
                  {item.label}
                </Link>
                {' — '}
                {item.context}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="article-faq-heading" className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-6">
          <h2 id="article-faq-heading" className="mb-5 font-display text-2xl font-bold text-[#0F2D54]">
            Frequently asked questions
          </h2>
          <FAQAccordion faqs={post.faqs} />
        </section>
      </article>
      <aside className="mt-12 rounded-xl bg-slate-50 p-6">
        <h2 className="font-display text-xl font-bold text-[#0F2D54]">Have a project in mind?</h2>
        <p className="mt-2 leading-7 text-slate-600">
          Talk to The Software Lab about your website, software or digital growth goals.
        </p>
        <Link className="mt-4 inline-flex font-semibold text-[#0F2D54] hover:text-[#10A5B5]" href="/contact">
          Contact our team <span aria-hidden="true" className="ml-1">→</span>
        </Link>
      </aside>
      <JsonLd data={createFAQStructuredData(post.faqs)} />
      <JsonLd data={articleSchema} />
    </main>
  );
}
