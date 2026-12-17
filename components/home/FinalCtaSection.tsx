import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { TrackedAnchor } from '@/components/analytics/TrackedLink';

export default function FinalCtaSection() {
  return (
    <section id="audit" aria-labelledby="audit-heading" className="scroll-mt-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="rounded-2xl bg-slate-900 px-6 py-14 text-center text-white sm:px-12 sm:py-16">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-300">Free Technical Audit</p>
          <h2 id="audit-heading" className="mx-auto mt-3 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
            Find Out Why Competitors Outrank You on Google—and AI Search.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-slate-200">
            Get a teardown of your technical SEO, AI citation gaps, and conversion tracking leaks. No fluff, no obligation, no junior account managers.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Request Your Free Site Audit
          </Link>

          <address className="mt-10 flex flex-col items-center justify-center gap-5 border-t border-slate-700 pt-7 text-sm not-italic text-slate-200 sm:flex-row sm:flex-wrap sm:gap-x-8">
            <TrackedAnchor
              className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              href="tel:+919870871386"
              eventName="phone_click"
              eventParams={{ location: 'final_cta' }}
            >
              <Phone aria-hidden="true" className="size-4 text-blue-300" /> +91 98708 71386
            </TrackedAnchor>
            <TrackedAnchor
              className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              href="https://wa.me/919870871386"
              target="_blank"
              rel="noopener noreferrer"
              eventName="whatsapp_click"
              eventParams={{ location: 'final_cta' }}
            >
              <Phone aria-hidden="true" className="size-4 text-blue-300" /> WhatsApp
            </TrackedAnchor>
            <a className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600" href="mailto:softwarelabdehradun@gmail.com">
              <Mail aria-hidden="true" className="size-4 text-blue-300" /> softwarelabdehradun@gmail.com
            </a>
            <Link className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600" href="/dehradun">
              <MapPin aria-hidden="true" className="size-4 text-blue-300" /> Dehradun, Uttarakhand, India · Serving Clients Globally
            </Link>
          </address>
        </div>
      </div>
    </section>
  );
}
