import type { ReactNode } from 'react';

type SectionBadgeProps = {
  children: ReactNode;
  variant?: 'light' | 'dark';
  className?: string;
};

export default function SectionBadge({
  children,
  variant = 'light',
  className = '',
}: SectionBadgeProps) {
  const styles =
    variant === 'dark'
      ? 'border-[#38BDF8]/30 bg-white/10 text-[#38BDF8]'
      : 'border-blue-200 bg-blue-50 text-blue-700';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${styles} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
