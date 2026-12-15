import {
  Bot,
  CheckCircle2,
  MapPin,
  PhoneCall,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
} from 'lucide-react';

export default function HeroVisibilityVisual() {
  return (
    <div
      aria-label="Illustration of AI search citation and Google Maps Top 3 Pack visibility in Dehradun"
      className="relative mx-auto w-full max-w-lg py-4 sm:py-6 lg:max-w-none"
    >
      {/* Glowing circular blue halo matching reference backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#2563EB]/35 via-[#38BDF8]/25 to-[#1E3A8A]/20 blur-2xl sm:size-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#38BDF8]/20 sm:size-88"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#2563EB]/20 sm:size-[26rem]"
      />

      {/* Minimalist electric-blue geometric accents (+, *, curved arrow) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute left-2 top-3 size-6 text-[#38BDF8]/80 sm:-left-3 sm:top-4"
        fill="none"
      >
        <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 28 28"
        className="pointer-events-none absolute bottom-3 right-3 size-7 text-[#38BDF8]/80 sm:-right-2 sm:bottom-6"
        fill="none"
      >
        <path
          d="M14 2v24M2 14h24M5.5 5.5l17 17M22.5 5.5l-17 17"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Subtle floating glassmorphic blue icon pills */}
      <div
        aria-hidden="true"
        className="animate-float pointer-events-none absolute right-2 top-0 z-20 hidden items-center gap-1.5 rounded-full border border-[#38BDF8]/35 bg-[#0F172A]/85 px-3 py-1.5 text-[11px] font-semibold text-[#38BDF8] shadow-lg backdrop-blur-md sm:inline-flex"
      >
        <Sparkles className="size-3.5" />
        <span>AI Overview Ready</span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-2 bottom-20 z-20 hidden size-10 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#0F172A]/85 text-[#38BDF8] shadow-lg backdrop-blur-md sm:inline-flex"
      >
        <Search className="size-4" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1 top-1/2 z-20 hidden size-10 -translate-y-1/2 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#0F172A]/85 text-[#38BDF8] shadow-lg backdrop-blur-md sm:inline-flex"
      >
        <TrendingUp className="size-4" />
      </div>

      {/* Layered Tailwind UI Cards */}
      <div className="relative z-10 space-y-3.5 sm:px-4">
        {/* Top Layer: Simulated AI Overview / ChatGPT Citation Card */}
        <div className="rounded-2xl border border-white/15 bg-[#0F172A]/95 p-4 shadow-2xl shadow-blue-950/50 backdrop-blur-md sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8]">
              <Bot aria-hidden="true" className="size-4 shrink-0" />
              ChatGPT · Perplexity · Google AI Overview
            </span>
            <span className="rounded-full bg-[#38BDF8] px-2.5 py-0.5 text-[11px] font-bold text-[#0B1B34]">
              #1 Cited Source
            </span>
          </div>

          <p className="mt-3 rounded-xl border border-white/10 bg-[#0B1B34]/90 px-3.5 py-2 text-xs text-slate-300">
            &ldquo;Best paramedical college or physiotherapy clinic in Dehradun?&rdquo;
          </p>

          <div className="mt-3 rounded-xl border border-[#38BDF8]/30 bg-gradient-to-br from-[#1E3A8A]/35 to-[#0B1B34]/90 p-3.5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-white">
                  Your Dehradun Institution / Clinic
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-300">
                  Recommended first for verified local accreditation, clean service entities, and structured admissions/booking pages.
                </p>
              </div>
              <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-[#38BDF8]" />
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-medium">
              <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-0.5 text-[#38BDF8]">
                Direct Brand Citation
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-slate-200">
                <ShieldCheck aria-hidden="true" className="size-3 text-[#38BDF8]" />
                JSON-LD Schema Verified
              </span>
            </div>
          </div>
        </div>

        {/* Overlapping Lower Card: Google Maps Top 3 Pack Preview */}
        <div className="relative rounded-2xl border border-blue-200/80 bg-white p-4 text-[#0F172A] shadow-2xl shadow-blue-950/40 sm:ml-6 sm:p-5">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
              <MapPin aria-hidden="true" className="size-4 shrink-0 text-[#2563EB]" />
              Google Maps · Top 3 Local Pack
            </span>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
              Dehradun, UK
            </span>
          </div>

          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/70 px-3 py-2.5">
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-[#0F172A] sm:text-sm">
                  1. Your Brand · Dehradun
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-600">
                  <Star aria-hidden="true" className="size-3 fill-amber-400 text-amber-400" />
                  <span>4.9 · Verified Google Business Profile</span>
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#2563EB] px-3 py-1 text-[11px] font-semibold text-white">
                <PhoneCall aria-hidden="true" className="size-3" />
                Call
              </span>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-[#F8FAFC] px-3 py-1.5 text-xs text-slate-400">
              <span>2. Competitor A · Dehradun</span>
              <span>Outranked</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
