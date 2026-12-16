import { Sparkles } from 'lucide-react';

export type AiSummaryProps = {
  title: string;
  summary: string;
  bullets: ReadonlyArray<string>;
  headingAs?: 'h2' | 'h3';
  variant?: 'light' | 'dark';
  label?: string;
  className?: string;
};

export default function AiSummary({
  title,
  summary,
  bullets,
  headingAs = 'h2',
  variant = 'light',
  label = 'Quick Summary',
  className = '',
}: AiSummaryProps) {
  const Heading = headingAs;
  const isDark = variant === 'dark';

  return (
    <section
      aria-label="Quick Summary"
      data-ai-summary="true"
      className={`rounded-2xl border p-6 sm:p-7 ${
        isDark
          ? 'border-blue-400/25 bg-white/5 text-white'
          : 'border-blue-200/80 bg-blue-50/70 text-[#0F172A]'
      } ${className}`.trim()}
    >
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] ${
          isDark ? 'text-[#38BDF8]' : 'text-[#2563EB]'
        }`}
      >
        <Sparkles aria-hidden="true" className="size-3.5 shrink-0" />
        <span>{label}</span>
      </span>

      <Heading
        className={`mt-2.5 font-display text-xl font-bold tracking-tight sm:text-2xl ${
          isDark ? 'text-white' : 'text-[#0F172A]'
        }`}
      >
        {title}
      </Heading>

      <p
        className={`mt-3 text-sm leading-6 sm:text-base sm:leading-7 ${
          isDark ? 'text-slate-300' : 'text-[#334155]'
        }`}
      >
        {summary}
      </p>

      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {bullets.map((bullet) => (
          <li
            key={bullet}
            className={`flex items-start gap-2.5 text-xs leading-5 sm:text-sm sm:leading-6 ${
              isDark ? 'text-slate-200' : 'text-[#334155]'
            }`}
          >
            <span
              aria-hidden="true"
              className={`mt-2 size-1.5 shrink-0 rounded-full ${
                isDark ? 'bg-[#38BDF8]' : 'bg-[#2563EB]'
              }`}
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
