import { ArrowUpRight, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { TrackedAnchor, TrackedLink } from '@/components/analytics/TrackedLink';

type AuditCtaBandProps = {
  badge?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  showDirectContacts?: boolean;
};

export default function AuditCtaBand({
  badge = 'Free 3-Minute AI Visibility Audit',
  title = 'Find Out If ChatGPT & Google Recommend Your Competitors Over You.',
  description = 'Get a free 3-minute video breakdown showing your exact AI Search (AEO) and Local SEO gaps—and how to turn searches into daily inquiries.',
  primaryLabel = 'Free SEO Audit',
  primaryHref = '/#audit-form',
  secondaryLabel,
  secondaryHref,
  showDirectContacts = true,
}: AuditCtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B1B34] py-14 text-white sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(30,58,138,0.4),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs sm:p-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#38BDF8]">
                <Sparkles aria-hidden="true" className="size-3.5" />
                {badge}
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col lg:items-end">
              <div className="flex flex-wrap items-center gap-3">
                <TrackedLink
                  href={primaryHref}
                  eventName={
                    primaryHref.includes('#audit-form') || primaryLabel.toLowerCase().includes('audit')
                      ? 'cta_click'
                      : undefined
                  }
                  eventParams={{ location: 'inner_page_cta' }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition-colors hover:bg-[#1D4ED8]"
                >
                  <span>{primaryLabel}</span>
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </TrackedLink>

                {secondaryLabel && secondaryHref ? (
                  <TrackedLink
                    href={secondaryHref}
                    eventName={
                      secondaryHref.includes('#audit-form') || secondaryLabel.toLowerCase().includes('audit')
                        ? 'cta_click'
                        : undefined
                    }
                    eventParams={{ location: 'inner_page_cta' }}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#38BDF8]/60 hover:bg-white/10"
                  >
                    <span>{secondaryLabel}</span>
                    <ArrowUpRight aria-hidden="true" className="size-4 text-[#38BDF8]" />
                  </TrackedLink>
                ) : null}
              </div>

              {showDirectContacts ? (
                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-slate-300">
                  <TrackedAnchor
                    href="https://wa.me/919870871386?text=Hello%20Software%20Lab,%20I%20would%20like%20my%20free%203-minute%20AI%20Visibility%20Audit."
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="whatsapp_click"
                    eventParams={{ location: 'inner_page_cta' }}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#38BDF8]"
                  >
                    <MessageCircle aria-hidden="true" className="size-3.5 text-[#38BDF8]" />
                    <span>WhatsApp Us</span>
                  </TrackedAnchor>
                  <TrackedAnchor
                    href="tel:+919870871386"
                    eventName="phone_click"
                    eventParams={{ location: 'inner_page_cta' }}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#38BDF8]"
                  >
                    <Phone aria-hidden="true" className="size-3.5 text-[#38BDF8]" />
                    <span>+91 98708 71386</span>
                  </TrackedAnchor>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
