import Link from 'next/link';
import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import InnerPageHero from '@/components/ui/InnerPageHero';
import SectionBadge from '@/components/ui/SectionBadge';
import { TrackedAnchor, TrackedLink } from '@/components/analytics/TrackedLink';
import ContactForm from '@/components/ContactForm';
import { BreadcrumbJsonLd, createFAQStructuredData, JsonLd, ORGANIZATION_ID } from '@/components/JsonLd';
import { createMetadata, SITE_URL } from '@/lib/seo-config';

export const metadata = createMetadata('/contact');

const contactFaqs = [
  {
    question: 'Do you handle both SEO/AEO and custom software?',
    answer:
      'Yes. Our core focus is SEO & Answer Engine Optimization (AEO) for local leads, and our engineering team also builds Next.js web applications, custom ERPs, and conversion tracking.',
  },
  {
    question: 'Do you build custom CRM systems?',
    answer:
      'Absolutely. If off-the-shelf software is limiting your admissions or sales team, we can engineer a bespoke CRM tailored to your lead-generation workflow.',
  },
  {
    question: 'What is your web development tech stack?',
    answer:
      'We specialize in Next.js, React, and TypeScript for fast, SEO-friendly, AEO-ready web applications.',
  },
];

export default function ContactPage() {
  const faqSchema = createFAQStructuredData(contactFaqs);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact & Proposal', path: '/contact' },
  ];

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Free 3-Min AI Visibility & SEO Audit',
    description:
      'Request your free 3-minute AI Visibility & Local SEO video audit—or scope a Next.js website, Google Ads retainer, or custom ERP with Software Lab.',
    url: `${SITE_URL}/contact`,
    mainEntity: {
      '@id': ORGANIZATION_ID,
    },
  };

  return (
    <>
      <JsonLd data={contactSchema} />
      <JsonLd data={faqSchema} />
      <BreadcrumbJsonLd items={breadcrumbs} />

      <main className="overflow-x-clip bg-white text-[#0F172A]">
        <InnerPageHero
          title="Book Your Free 3-Minute AI Visibility, SEO & Website Audit"
          description="Get a zero-fluff video breakdown of how Google, Google Maps, ChatGPT, and Perplexity treat your brand—or request a scoped proposal for Next.js web development, Google Ads retainers, and custom institutional ERP."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Contact' },
          ]}
        >
          <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
            <TrackedLink
              href="/contact?service=audit"
              eventName="cta_click"
              eventParams={{ location: 'inner_page_cta' }}
              className="rounded-full border border-[#38BDF8]/30 bg-white/10 px-3.5 py-1.5 text-[#38BDF8] transition-colors hover:bg-white/15"
            >
              Free SEO Audit
            </TrackedLink>
            <Link
              href="/contact?service=seo-retainer"
              className="rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-slate-200 transition-colors hover:border-[#38BDF8]/50 hover:text-white"
            >
              SEO &amp; Ads Retainer
            </Link>
            <Link
              href="/contact?service=web-development"
              className="rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-slate-200 transition-colors hover:border-[#38BDF8]/50 hover:text-white"
            >
              Next.js Web Dev
            </Link>
            <Link
              href="/contact?service=tracking-setup"
              className="rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-slate-200 transition-colors hover:border-[#38BDF8]/50 hover:text-white"
            >
              GA4 / GTM Tracking
            </Link>
            <Link
              href="/contact?service=custom-erp"
              className="rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-slate-200 transition-colors hover:border-[#38BDF8]/50 hover:text-white"
            >
              Custom ERP / SaaS
            </Link>
          </div>
        </InnerPageHero>

        {/* Contact Details + Inquiry Form */}
        <section aria-label="Contact Details and Inquiry Form" className="bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            {/* Left Column: Direct Contacts */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-5">
              <div>
                <SectionBadge>Direct Contacts</SectionBadge>
                <h2 className="mt-3 font-display text-2xl font-bold text-[#0F172A]">
                  Software Lab Office
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#475569]">
                  Reach us directly for AI Visibility audits, Local SEO retainers, or custom engineering quotes.
                </p>

                <div className="mt-6 space-y-3 text-sm text-[#0F172A]">
                  <TrackedAnchor
                    href="tel:+919870871386"
                    eventName="phone_click"
                    eventParams={{ location: 'contact_page' }}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
                  >
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                      <Phone className="size-4" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Call Directly
                      </p>
                      <p className="font-semibold text-[#0F172A]">+91 98708 71386</p>
                    </div>
                  </TrackedAnchor>

                  <TrackedAnchor
                    href="https://wa.me/919870871386?text=Hello%20Software%20Lab,%20I%20would%20like%20my%20free%203-minute%20AI%20Visibility%20Audit."
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="whatsapp_click"
                    eventParams={{ location: 'contact_page' }}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
                  >
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                      <MessageCircle className="size-4" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Instant Chat
                      </p>
                      <p className="font-semibold text-[#0F172A]">WhatsApp (+91 98708 71386)</p>
                    </div>
                  </TrackedAnchor>

                  <a
                    href="mailto:softwarelabdehradun@gmail.com"
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
                  >
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB]">
                      <Mail className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Email Address
                      </p>
                      <p className="truncate font-semibold text-[#0F172A]">
                        softwarelabdehradun@gmail.com
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="mt-6 space-y-2 border-t border-slate-200 pt-4 text-xs text-[#475569]">
                <p className="flex items-center gap-2">
                  <MapPin className="size-4 shrink-0 text-[#2563EB]" />
                  <span>Dehradun, Uttarakhand, India (Serving nationwide)</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="size-4 shrink-0 text-[#2563EB]" />
                  <span>Mon–Sat, 10:00 AM – 6:00 PM IST (Typical reply within 1 business day)</span>
                </p>
              </div>
            </div>

            {/* Right Column: Clean Inquiry Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>

        {/* FAQs & Assurance */}
        <section aria-labelledby="faq-heading" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <SectionBadge>Got Questions?</SectionBadge>
              <h2 id="faq-heading" className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Frequently Asked Questions
              </h2>
              <div className="mt-6 divide-y divide-slate-200">
                {contactFaqs.map((faq) => (
                  <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="font-display text-base font-bold text-[#0F172A]">
                      {faq.question}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-[#475569]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-blue-200 bg-blue-50/70 px-6 py-4 text-center text-xs font-medium text-[#0F172A] sm:flex-row sm:text-left sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck aria-hidden="true" className="size-4 shrink-0 text-[#2563EB]" />
                NDA-protected discussions. No spam, sales pushiness, or long-term lock-ins.
              </span>
              <span className="font-semibold text-blue-700">Software Lab · Dehradun</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
