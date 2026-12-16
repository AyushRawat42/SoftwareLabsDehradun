import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import InnerPageHero from '@/components/ui/InnerPageHero';
import AuditCtaBand from '@/components/ui/AuditCtaBand';

export default function NotFound() {
  return (
    <main className="overflow-x-clip bg-white text-[#0F172A]">
      <InnerPageHero
        title="Page Not Found"
        description="The page you requested may have moved or no longer exists. Explore our SEO & AI Search (AEO) services, deployed case studies, or request a free 3-minute AI visibility audit."
        primaryCta={{ label: 'Back to Homepage', href: '/' }}
        secondaryCta={{ label: 'Free SEO Audit', href: '/#audit-form' }}
      />

      <section className="bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Popular Destinations
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'SEO & AEO Services', href: '/services/seo-services' },
              { label: 'All Capabilities', href: '/services' },
              { label: 'Deployed Case Studies', href: '/work' },
              { label: 'Contact Software Lab', href: '/contact' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-blue-300 hover:text-[#2563EB]"
              >
                <span>{item.label}</span>
                <ArrowUpRight aria-hidden="true" className="size-4 text-[#2563EB] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AuditCtaBand />
    </main>
  );
}
