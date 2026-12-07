import Link from 'next/link';
import CTABanner from '@/components/CTABanner';
import FAQAccordion from '@/components/FAQAccordion';
import ProcessTimeline from '@/components/ProcessTimeline';
import RelatedServices from '@/components/RelatedServices';
import { BreadcrumbJsonLd, createFAQStructuredData, createServiceStructuredData, JsonLd } from '@/components/JsonLd';
import { homepageProcessSteps } from '@/lib/homepage-content';
import type { ServiceContent } from '@/lib/service-content';

export default function ServicePageTemplate({ service }: { service: ServiceContent }) {
  const faqs = createFAQStructuredData(service.faqs);

  return (
    <>
      <JsonLd
        data={createServiceStructuredData({
          name: service.name,
          description: service.description,
          path: service.path,
        })}
      />
      <JsonLd data={faqs} />
      <BreadcrumbJsonLd items={[{ name: 'Home', path: '/' }, { name: service.name, path: service.path }]} />
      <main className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 sm:p-10 lg:p-14">
          <nav aria-label="Breadcrumbs" className="mb-5 text-sm text-slate-500">
            <Link href="/" className="hover:text-[#0d8592]">Home</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span className="text-[#0F2D54]">Services</span>
          </nav>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0d8592]">Services · Dehradun and India</p>
          <h1 className="mt-3 max-w-5xl font-display text-3xl font-bold tracking-tight text-[#0F2D54] sm:text-5xl">
            {service.name} Company in India – The Software Lab
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">{service.description}</p>
          <Link
            href="/contact"
            className="mt-7 inline-flex rounded-md bg-[#0F2D54] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#143e74]"
          >
            Get a Consultation
          </Link>
        </section>

        <section aria-labelledby="what-is-heading">
          <h2 id="what-is-heading" className="font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
            What Is {service.name}?
          </h2>
          <p className="mt-4 max-w-4xl text-base leading-7 text-slate-600">{service.definition}</p>
        </section>

        <section aria-labelledby="who-needs-heading" className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 id="who-needs-heading" className="font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
            Who Needs This Service?
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {service.audience.map((item) => (
              <li key={item} className="rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-700">{item}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="problems-heading">
          <h2 id="problems-heading" className="font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">Problems We Solve</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {service.problems.map(({ problem, solution }) => (
              <article key={problem} className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-display font-bold text-[#0F2D54]">{problem}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{solution}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="solutions-heading">
          <h2 id="solutions-heading" className="font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
            Our {service.name} Solutions
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {service.solutions.map((item) => (
              <li key={item} className="rounded-lg border border-slate-200 bg-white p-4 text-sm font-medium leading-6 text-slate-700">{item}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="features-heading" className="rounded-xl bg-[#0F2D54] p-6 text-white sm:p-8">
          <h2 id="features-heading" className="font-display text-2xl font-bold sm:text-3xl">Features and Functionalities</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 rounded-lg border border-white/15 bg-white/5 p-4 text-sm leading-6">
                <span aria-hidden="true" className="text-teal-200">✓</span>{feature}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="process-heading">
          <h2 id="process-heading" className="mb-5 font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
            How Our Process Works
          </h2>
          <ProcessTimeline steps={homepageProcessSteps} />
        </section>

        <section aria-labelledby="technology-heading" className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 id="technology-heading" className="font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
            Technologies and Tools
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
            These technologies and platforms are present in The Software Lab’s current implementation or service materials. Final choices are confirmed against project requirements.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {service.technologies.map((technology) => (
              <li key={technology} className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-[#0F2D54]">{technology}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="why-heading">
          <h2 id="why-heading" className="font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">Why Choose The Software Lab?</h2>
          <p className="mt-4 max-w-4xl text-base leading-7 text-slate-600">{service.whyChoose}</p>
          <p className="mt-3 text-xs leading-5 text-slate-500">
            Project descriptions and performance figures are drawn from existing portfolio material; detailed client permissions and supporting evidence should be confirmed before expanding these claims.
          </p>
        </section>

        <section aria-labelledby="projects-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0d8592]">Selected work</p>
              <h2 id="projects-heading" className="mt-2 font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
                Relevant Projects and Case Studies
              </h2>
            </div>
            <Link href="/work" className="text-sm font-semibold text-[#0F2D54] hover:text-[#0d8592]">Browse all work →</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {service.projects.map((project) => (
              <article key={project.href} className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-display font-bold text-[#0F2D54]">
                  <Link href={project.href} className="hover:text-[#0d8592]">{project.name}</Link>
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{project.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="cost-heading" className="border-l-4 border-[#10A5B5] bg-slate-50 p-6 sm:p-8">
          <h2 id="cost-heading" className="font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
            Cost and Project Timeline
          </h2>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">{service.costTimeline}</p>
        </section>

        <section aria-labelledby="faq-heading" className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0d8592]">Questions and answers</p>
          <h2 id="faq-heading" className="mb-6 mt-2 font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
            Frequently Asked Questions About {service.name}
          </h2>
          <FAQAccordion faqs={service.faqs} />
        </section>

        <section aria-labelledby="related-heading">
          <h2 id="related-heading" className="mb-5 font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
            Related Services and Solutions
          </h2>
          <RelatedServices links={service.related} />
        </section>

        <CTABanner
          title={`Discuss your ${service.name.toLowerCase()} requirements`}
          description="Share your goals and constraints to plan a suitable next step with The Software Lab."
          actionLabel="Get a Consultation"
        />
      </main>
    </>
  );
}
