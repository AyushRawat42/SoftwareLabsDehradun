import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BarChart3, Building2, Code2, GraduationCap, Layers3, Search, Settings2, Workflow } from 'lucide-react';
import CTABanner from '@/components/CTABanner';
import FAQAccordion from '@/components/FAQAccordion';
import ProcessTimeline from '@/components/ProcessTimeline';
import { JsonLd, createFAQStructuredData } from '@/components/JsonLd';
import { homepageFaqs, homepageProcessSteps } from '@/lib/homepage-content';
import { createMetadata } from '@/lib/seo-config';

export const metadata = createMetadata('/');

const serviceCards = [
  {
    title: 'Custom Next.js Web Development',
    description: 'High-speed Next.js web applications, institutional portals, and WordPress to Next.js migrations.',
    href: '/services/web-development',
    icon: Building2,
  },
  {
    title: 'Technical SEO & Google Ads Retainers',
    description: 'Search visibility, local SEO in Dehradun, and high-intent Google Ads campaigns tied to qualified leads.',
    href: '/services/seo-digital-marketing',
    icon: Search,
  },
  {
    title: 'GA4, GTM & Meta CAPI Tracking',
    description: 'Clean conversion tracking setup for calls, WhatsApp clicks, and B2B lead forms.',
    href: '/services/web-analytics-tracking',
    icon: BarChart3,
  },
  {
    title: 'Custom Software & ERP Portals',
    description: 'Purpose-built college & school ERP portals, Hotel PMS, and multi-tenant SaaS systems.',
    href: '/services/custom-software-erp',
    icon: Code2,
  },
  {
    title: 'Education & Healthcare Solutions',
    description: 'Admissions websites, patient inquiry funnels, and campus automation for institutional leaders.',
    href: '/industries/education-healthcare',
    icon: GraduationCap,
  },
  {
    title: 'Enterprise ERP & CRM Workflows',
    description: 'Connected operational systems for admissions, fees, attendance, sales pipelines, and reporting.',
    href: '/services/erp-development',
    icon: Layers3,
  },
] as const;

const audience = [
  'Educational institutions',
  'Schools and colleges',
  'Healthcare organizations',
  'Small and medium businesses',
  'Growing enterprises',
] as const;

const problems = [
  {
    problem: 'Disconnected processes and repeated manual work',
    solution: 'Plan custom software or ERP workflows that bring relevant tasks and information into a coherent system.',
  },
  {
    problem: 'Visitors cannot find key information or take the next step',
    solution: 'Improve website structure, mobile experience and enquiry journeys for the people the organization serves.',
  },
  {
    problem: 'Leads are difficult to organize and follow up',
    solution: 'Design CRM and lead-management workflows that make enquiry status and ownership easier to track.',
  },
  {
    problem: 'Marketing activity is hard to measure',
    solution: 'Implement analytics and conversion tracking, then connect SEO and advertising goals to useful actions.',
  },
] as const;

const differentiators = [
  {
    title: 'Technical expertise',
    detail: 'Existing projects use Next.js, React, TypeScript and Tailwind CSS.',
    proof: 'Verified in the current production codebase.',
  },
  {
    title: 'Custom-built solutions',
    detail: 'The current portfolio includes college and school portal experiences.',
    proof: 'See the existing portal screenshots and project descriptions in Work.',
  },
  {
    title: 'Industry experience',
    detail: 'Current project material includes education and sports academy work.',
    proof: 'SIMS College and Aspire Academy are named in the current portfolio.',
  },
  {
    title: 'Development methodology',
    detail: 'Projects follow discovery, planning, design, development, testing and deployment.',
    proof: 'The workflow is outlined below; add verified delivery examples before making outcome claims.',
  },
  {
    title: 'Support and maintenance',
    detail: 'Post-launch support can be discussed as part of project planning.',
    proof: 'Concrete support scope or service metrics: to be supplied from verified company data.',
  },
] as const;

const projects = [
  {
    name: 'SIMS College',
    summary: 'College website and admissions experience.',
    outcome: 'The existing portfolio describes a 98/100 PageSpeed score.',
    image: '/images/sims/sims-case-study-hero.webp',
    alt: 'SIMS College case-study preview',
    href: '/case-studies/sims-college',
    client: 'SIMS College (as named in the current portfolio)',
  },
  {
    name: 'Aspire Academy',
    summary: 'Sports coaching and defence preparation admissions portal.',
    outcome: 'The existing portfolio describes a 97/100 mobile speed score.',
    image: '/images/aspire/aspire-case-study-hero.webp',
    alt: 'Aspire Academy case-study preview',
    href: '/case-studies/aspire-academy',
    client: 'Aspire Academy (as named in the current portfolio)',
  },
  {
    name: 'College Portal for Universities',
    summary: 'Campus portal experience for academic and student workflows.',
    outcome: 'Existing portfolio material references NEP 2020 and NAAC workflows.',
    image: '/images/college-portal/college-conversion-ui.webp',
    alt: 'College portal interface preview',
    href: '/case-studies/college-portal',
    client: 'Client name not published in current project material.',
  },
  {
    name: 'Parent-Student Portal for Schools',
    summary: 'School portal for attendance, circulars, homework and fee information.',
    outcome: 'The current portfolio includes portal screenshots and feature descriptions.',
    image: '/images/parent-portal/school-portal-hero.webp',
    alt: 'Parent and student portal preview',
    href: '/case-studies/parent-student-portal',
    client: 'Client name not published in current project material.',
  },
] as const;

export default function HomePage() {
  const faqSchema = createFAQStructuredData([...homepageFaqs]);

  return (
    <>
      <JsonLd data={faqSchema} />
      <main className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <section className="grid items-center gap-8 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:p-14">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#0d8592]">Next.js Engineering &amp; Growth · Dehradun, India &amp; Worldwide</p>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#0F2D54] sm:text-5xl lg:text-6xl">
              Custom Next.js Web Apps, Technical SEO &amp; Conversion Tracking
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              We build fast{' '}
              <Link href="/services/web-development" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
                custom Next.js website development
              </Link>{' '}
              projects, run{' '}
              <Link href="/services/seo-digital-marketing" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
                technical SEO and Google Ads retainers
              </Link>
              , and implement{' '}
              <Link href="/services/web-analytics-tracking" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
                GA4, GTM, and Meta CAPI conversion tracking setup
              </Link>{' '}
              for businesses and institutions across India &amp; globally.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#0F2D54] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#143e74]"
              >
                Book Free 15-Min Audit <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F2D54] transition-colors hover:border-[#10A5B5]"
              >
                Explore Deployed Work
              </Link>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
            <Image
              src="/images/parent-portal/school-portal-hero.webp"
              alt="School parent and student portal interface"
              width={733}
              height={652}
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="h-auto w-full rounded-lg object-contain"
            />
            <p className="px-2 pb-1 pt-3 text-sm font-semibold text-[#0F2D54]">Software built around real user journeys</p>
          </div>
        </section>

        <section aria-labelledby="company-intro">
          <div className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0d8592]">The company</p>
            <h2 id="company-intro" className="mt-2 font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
              Who is The Software Lab?
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              The Software Lab is a founder-led engineering and performance marketing studio based in Dehradun, Uttarakhand, serving India and global remote clients. We specialize in{' '}
              <Link href="/services/web-development" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
                WordPress to Next.js migration
              </Link>
              ,{' '}
              <Link href="/services/custom-software-erp" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
                custom college and school ERP portals
              </Link>
              ,{' '}
              <Link href="/services/seo-digital-marketing" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
                local SEO services in Dehradun
              </Link>
              , and end-to-end{' '}
              <Link href="/industries/education-healthcare" className="font-semibold text-[#0F2D54] underline decoration-[#10A5B5]/60 underline-offset-4 hover:text-[#0d8592]">
                admissions and patient-inquiry portals for education and healthcare
              </Link>
              .
            </p>
          </div>
        </section>

        <section id="services" aria-labelledby="services-heading" className="scroll-mt-24">
          <div className="mb-6 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0d8592]">What we do</p>
            <h2 id="services-heading" className="mt-2 font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
              Software, websites and digital growth solutions
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {serviceCards.map(({ title, description, href, icon: Icon }) => (
              <Link
                key={title}
                href={href}
                className="group rounded-xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#10A5B5]/70 hover:shadow-md"
              >
                <Icon aria-hidden="true" className="size-6 text-[#10A5B5]" />
                <h3 className="mt-4 font-display text-lg font-bold text-[#0F2D54] group-hover:text-[#0d8592]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#0F2D54]">
                  Explore <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="audience-heading" className="rounded-2xl bg-[#0F2D54] p-6 text-white sm:p-9">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-200">Who we serve</p>
            <h2 id="audience-heading" className="mt-2 font-display text-2xl font-bold sm:text-3xl">
              Technology for organizations with real operational needs
            </h2>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {audience.map((item) => (
              <li key={item} className="flex items-start gap-2 rounded-lg border border-white/15 bg-white/5 p-4 text-sm leading-6">
                <span aria-hidden="true" className="mt-0.5 text-teal-200">✓</span>{item}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="problems-heading">
          <div className="mb-6 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0d8592]">Problems we solve</p>
            <h2 id="problems-heading" className="mt-2 font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
              Reduce operational friction and improve digital journeys
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {problems.map(({ problem, solution }) => (
              <article key={problem} className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-[1fr_auto_1.2fr] sm:items-start">
                <div>
                  <h3 className="font-display font-bold text-[#0F2D54]">Bottleneck</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{problem}</p>
                </div>
                <Workflow aria-hidden="true" className="hidden size-5 text-[#10A5B5] sm:mt-1 sm:block" />
                <div>
                  <h3 className="font-display font-bold text-[#0F2D54]">Approach</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{solution}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="why-heading">
          <div className="mb-6 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0d8592]">Why choose The Software Lab?</p>
            <h2 id="why-heading" className="mt-2 font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
              A practical engineering partner, with proof kept specific
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map(({ title, detail, proof }) => (
              <article key={title} className="rounded-xl border border-slate-200 bg-white p-5">
                <Settings2 aria-hidden="true" className="size-5 text-[#10A5B5]" />
                <h3 className="mt-3 font-display font-bold text-[#0F2D54]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
                <p className="mt-3 border-t border-slate-100 pt-3 text-xs leading-5 text-slate-500">
                  <span className="font-semibold text-slate-700">Evidence: </span>{proof}
                </p>
                {title === 'Support and maintenance' ? <>{/* TODO: Replace with verified project/company data */}</> : null}
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="projects-heading">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0d8592]">Featured projects</p>
              <h2 id="projects-heading" className="mt-2 font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
                Selected work from the existing portfolio
              </h2>
            </div>
            <Link href="/work" className="inline-flex items-center gap-1 text-sm font-semibold text-[#0F2D54] hover:text-[#0d8592]">
              View all work <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((project) => (
              <article key={project.href} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <Link href={project.href} aria-label={`View ${project.name} case study`}>
                  <div className="relative aspect-[4/3] bg-slate-50">
                    <Image src={project.image} alt={project.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-contain p-2" />
                  </div>
                </Link>
                <div className="p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#0d8592]">{project.client}</p>
                  <h3 className="mt-2 font-display font-bold text-[#0F2D54]">
                    <Link href={project.href} className="hover:text-[#0d8592]">{project.name}</Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{project.summary}</p>
                  <p className="mt-2 text-xs leading-5 text-slate-500">{project.outcome}</p>
                  {project.client.startsWith('Client name not') ? <>{/* TODO: Replace with verified project/company data */}</> : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="process-heading">
          <div className="mb-6 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0d8592]">How we work</p>
            <h2 id="process-heading" className="mt-2 font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
              From first discussion to ongoing support
            </h2>
          </div>
          <ProcessTimeline steps={homepageProcessSteps} />
        </section>

        <section aria-labelledby="faq-heading" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-9">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0d8592]">FAQs</p>
          <h2 id="faq-heading" className="mb-6 mt-2 font-display text-2xl font-bold text-[#0F2D54] sm:text-3xl">
            Frequently asked questions
          </h2>
          <FAQAccordion faqs={homepageFaqs} />
        </section>

        <CTABanner
          title="Looking for a technology partner for your next project?"
          description="Discuss your requirements with The Software Lab."
          actionLabel="Discuss Your Project"
        />
      </main>
    </>
  );
}
