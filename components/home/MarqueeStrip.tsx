import { Bot, MapPin, Search, Sparkles, TrendingUp } from 'lucide-react';

const marqueeItems = [
  { label: 'Answer Engine Optimization (AEO)', icon: Bot },
  { label: 'Local SEO & Maps Top 3', icon: MapPin },
  { label: 'Google AI Overviews', icon: Sparkles },
  { label: 'ChatGPT & Perplexity Citations', icon: Search },
  { label: 'High-Intent Organic Leads', icon: TrendingUp },
] as const;

export default function MarqueeStrip() {
  return (
    <div
      aria-label="Core SEO and AI Search capabilities"
      className="overflow-hidden border-y border-slate-200 bg-[#F8FAFC] py-4 sm:py-5"
    >
      <div className="animate-marquee flex w-max items-center gap-4 motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-4">
        {marqueeItems.map(({ label, icon: Icon }) => (
          <div
            key={`primary-${label}`}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700 shadow-2xs sm:text-sm"
          >
            <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#2563EB] text-white">
              <Icon aria-hidden="true" className="size-3.5" />
            </span>
            <span className="whitespace-nowrap">{label}</span>
          </div>
        ))}
        {marqueeItems.map(({ label, icon: Icon }) => (
          <div
            key={`dup-${label}`}
            aria-hidden="true"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700 shadow-2xs motion-reduce:hidden sm:text-sm"
          >
            <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#2563EB] text-white">
              <Icon className="size-3.5" />
            </span>
            <span className="whitespace-nowrap">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
