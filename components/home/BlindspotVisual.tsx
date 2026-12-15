import { AlertCircle, ArrowUpRight, Bot, CheckCircle2, MapPin, PhoneCall, Search } from 'lucide-react';

export default function BlindspotVisual() {
  return (
    <div
      aria-label="Visual comparison between Page 2 invisibility to AI and Top 3 Maps with AI citations"
      className="relative mx-auto grid max-w-md grid-cols-2 items-start gap-3 sm:max-w-lg sm:gap-5"
    >
      {/* Blue geometric + accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute -top-2 left-1/2 z-10 size-7 -translate-x-1/2 text-[#2563EB]"
        fill="none"
      >
        <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
      </svg>

      {/* Blue geometric starburst * accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 28 28"
        className="pointer-events-none absolute bottom-3 left-1/2 z-10 size-8 -translate-x-1/2 text-[#38BDF8]"
        fill="none"
      >
        <path
          d="M14 2v24M2 14h24M5.5 5.5l17 17M22.5 5.5l-17 17"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      {/* Left Staggered Capsule: Page 2 / Invisible to AI */}
      <div className="flex min-h-[305px] flex-col justify-between rounded-full border border-slate-200 bg-gradient-to-b from-slate-100 to-slate-50 px-4 py-9 text-[#0F172A] shadow-sm sm:min-h-[350px] sm:px-6 sm:py-10">
        <div className="px-1 text-center">
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 sm:text-[11px]">
            <AlertCircle aria-hidden="true" className="size-3 text-slate-500" />
            Before
          </span>
          <p className="mt-2 font-display text-xs font-bold leading-snug text-[#0F172A] sm:text-sm">
            Page 2 &amp; Invisible to AI
          </p>
        </div>

        <div className="space-y-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-2xs sm:p-3">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500 sm:text-[11px]">
              <Bot aria-hidden="true" className="size-3.5 shrink-0 text-slate-400" />
              <span>AI Answer</span>
            </div>
            <p className="mt-1 text-[11px] font-medium leading-snug text-slate-500">
              Brand not cited in recommendations
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-2xs sm:p-3">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500 sm:text-[11px]">
              <Search aria-hidden="true" className="size-3.5 shrink-0 text-slate-400" />
              <span>Google Rank #14</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-1/4 rounded-full bg-slate-300" />
            </div>
          </div>
        </div>

        <p className="px-2 text-center text-[10px] font-medium leading-snug text-slate-500 sm:text-[11px]">
          Leads go to competitors
        </p>
      </div>

      {/* Right Staggered Capsule (lower): Top 3 Maps & AI Cited */}
      <div className="mt-8 flex min-h-[305px] flex-col justify-between rounded-full border border-[#38BDF8]/40 bg-gradient-to-b from-[#0B1B34] via-[#0F172A] to-[#1E3A8A] px-4 py-9 text-white shadow-xl shadow-blue-950/25 sm:mt-12 sm:min-h-[350px] sm:px-6 sm:py-10">
        <div className="px-1 text-center">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#38BDF8] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0B1B34] sm:text-[11px]">
            <CheckCircle2 aria-hidden="true" className="size-3" />
            With AEO
          </span>
          <p className="mt-2 font-display text-xs font-bold leading-snug text-white sm:text-sm">
            Top 3 Maps &amp; AI Cited
          </p>
        </div>

        <div className="space-y-2">
          <div className="rounded-2xl border border-[#38BDF8]/30 bg-white/10 p-2.5 backdrop-blur-xs sm:p-3">
            <div className="flex items-center justify-between gap-1 text-[10px] font-semibold text-[#38BDF8] sm:text-[11px]">
              <span className="inline-flex items-center gap-1">
                <Bot aria-hidden="true" className="size-3.5 shrink-0" />
                AI Overview
              </span>
              <span>#1 Cited</span>
            </div>
            <p className="mt-1 text-[11px] leading-snug text-slate-200">
              Recommended by ChatGPT &amp; Google
            </p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 p-2.5 backdrop-blur-xs sm:p-3">
            <div className="flex items-center justify-between gap-1 text-[10px] font-semibold text-white sm:text-[11px]">
              <span className="inline-flex items-center gap-1">
                <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-[#38BDF8]" />
                Map Pack #1
              </span>
              <PhoneCall aria-hidden="true" className="size-3 text-[#38BDF8]" />
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-11/12 rounded-full bg-[#38BDF8]" />
            </div>
          </div>
        </div>

        <p className="inline-flex items-center justify-center gap-1 px-2 text-center text-[10px] font-semibold leading-snug text-[#38BDF8] sm:text-[11px]">
          <span>Daily inquiries 24/7</span>
          <ArrowUpRight aria-hidden="true" className="size-3 shrink-0" />
        </p>
      </div>
    </div>
  );
}
