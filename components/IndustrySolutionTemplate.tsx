import Link from 'next/link';
import CTABanner from '@/components/CTABanner';
import FAQAccordion from '@/components/FAQAccordion';
import {
  BreadcrumbJsonLd,
  createFAQStructuredData,
  createServiceStructuredData,
  JsonLd,
} from '@/components/JsonLd';
import type { IndustrySolutionContent } from '@/lib/industry-solution-content';

export default function IndustrySolutionTemplate({ content }: { content: IndustrySolutionContent }) {
  const faqSchema = createFAQStructuredData(content.faqs);
  const serviceSchema = createServiceStructuredData({
    name: content.title,
    description: content.description,
    path: content.path,
    serviceType: content.sector,
  });

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Capabilities', path: '/services' },
          { name: content.sector, path: content.path },
        ]}
      />
      <main className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 sm:p-10 lg:p-14">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0d8592]">Industry and solution expertise</p>
          <h1 className="mt-3 max-w-5xl font-display text-3xl font-bold tracking-tight text-[#0F2D54] sm:text-5xl">
            {content.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">{content.description}</p>
        </section>

        <section aria-labelledby="what-is-heading">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0d8592]">{content.sector}</p>
          <h2 id="what-is-heading" className="mt-2 font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
            What Is {content.sector} Development?
          </h2>
          <p className="mt-4 max-w-4xl text-base leading-7 text-slate-600">{content.description}</p>
        </section>

        <section aria-labelledby="challenges-heading" className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 id="challenges-heading" className="font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
            Challenges Faced by {content.target}
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {content.challenges.map((challenge) => (
              <li key={challenge} className="rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-700">{challenge}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="technology-heading">
          <h2 id="technology-heading" className="font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
            How Technology Can Solve These Problems
          </h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {content.technologyApproach.map((item, index) => (
              <li key={item} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#10A5B5]/10 text-sm font-bold text-[#0d8592]">{index + 1}</span>
                <span className="text-sm leading-6 text-slate-600">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="solutions-heading">
          <h2 id="solutions-heading" className="font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
            Software Solutions for {content.target}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.solutions.map(({ label, description, href }) => (
              <article key={label} className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-display font-bold text-[#0F2D54]">
                  {href ? <Link href={href} className="hover:text-[#0d8592]">{label}</Link> : label}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="features-heading" className="rounded-xl bg-[#0F2D54] p-6 text-white sm:p-8">
          <h2 id="features-heading" className="font-display text-2xl font-bold sm:text-3xl">Features and Functionalities</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {content.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 rounded-lg border border-white/15 bg-white/5 p-4 text-sm leading-6">
                <span aria-hidden="true" className="text-teal-200">✓</span>{feature}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="implementation-heading">
          <h2 id="implementation-heading" className="font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
            How {content.sector} Is Implemented
          </h2>
          <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.implementation.map(({ title, description }, index) => (
              <li key={title} className="rounded-xl border border-slate-200 bg-white p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0d8592]">Step {index + 1}</span>
                <h3 className="mt-2 font-display font-bold text-[#0F2D54]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="benefits-heading" className="border-l-4 border-[#10A5B5] bg-slate-50 p-6 sm:p-8">
          <h2 id="benefits-heading" className="font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">Who Can Benefit?</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {content.beneficiaries.map((beneficiary) => (
              <li key={beneficiary} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-[#0F2D54]">{beneficiary}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="projects-heading">
          <h2 id="projects-heading" className="font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
            Relevant Projects and Case Studies
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {content.projects.map(({ name, detail, href }) => (
              <article key={name} className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-display font-bold text-[#0F2D54]">
                  {href ? <Link href={href} className="hover:text-[#0d8592]">{name}</Link> : name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="why-heading">
          <h2 id="why-heading" className="font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">Why Choose The Software Lab?</h2>
          <p className="mt-4 max-w-4xl text-base leading-7 text-slate-600">{content.whyChoose}</p>
        </section>

        <section aria-labelledby="faq-heading" className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0d8592]">Questions and answers</p>
          <h2 id="faq-heading" className="mb-6 mt-2 font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
            {content.sector} FAQs
          </h2>
          <FAQAccordion faqs={content.faqs} />
        </section>

        <CTABanner
          title={content.ctaTitle}
          description="Discuss your organization’s requirements and request a consultation or product demonstration."
          actionLabel="Request a Demo or Consultation"
        />
      </main>
    </>
  );
}
