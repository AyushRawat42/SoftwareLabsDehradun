import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TrackedLink } from '@/components/analytics/TrackedLink';

type HeroCta = {
  label: string;
  href: string;
};

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type InnerPageHeroProps = {
  title: string;
  description: string;
  primaryCta?: HeroCta;
  secondaryCta?: HeroCta;
  breadcrumbs?: BreadcrumbItem[];
  meta?: ReactNode;
  children?: ReactNode;
};

export default function InnerPageHero({
  title,
  description,
  primaryCta,
  secondaryCta,
  breadcrumbs,
  meta,
  children,
}: InnerPageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B1B34] py-12 text-white sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(30,58,138,0.45),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(37,99,235,0.22),transparent_50%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Strict Heading Rule: <h1> is the first visual and DOM element */}
        <h1 className="max-w-4xl font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[3rem]">
          {title}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
          {description}
        </p>

        {meta ? <div className="mt-4">{meta}</div> : null}

        {(primaryCta || secondaryCta) && (
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            {primaryCta ? (
              <TrackedLink
                href={primaryCta.href}
                eventName={
                  primaryCta.href.includes('#audit-form') ||
                  primaryCta.label.toLowerCase().includes('audit')
                    ? 'cta_click'
                    : undefined
                }
                eventParams={{ location: 'inner_page_cta' }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-center text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition-colors hover:bg-[#1D4ED8] sm:text-base"
              >
                <span>{primaryCta.label}</span>
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </TrackedLink>
            ) : null}

            {secondaryCta ? (
              <TrackedLink
                href={secondaryCta.href}
                eventName={
                  secondaryCta.href.includes('#audit-form') ||
                  secondaryCta.label.toLowerCase().includes('audit')
                    ? 'cta_click'
                    : undefined
                }
                eventParams={{ location: 'inner_page_cta' }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:border-[#38BDF8]/60 hover:bg-white/10 sm:text-base"
              >
                <span>{secondaryCta.label}</span>
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-[#38BDF8]" />
              </TrackedLink>
            ) : null}
          </div>
        )}

        {children}

        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav
            aria-label="Breadcrumbs"
            className="mt-7 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400"
          >
            {breadcrumbs.map((item, idx) => (
              <span key={item.label} className="inline-flex items-center gap-2">
                {idx > 0 ? <span aria-hidden="true">/</span> : null}
                {item.href ? (
                  <Link href={item.href} className="transition-colors hover:text-[#38BDF8]">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-[#38BDF8]">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        ) : null}
      </div>
    </section>
  );
}
