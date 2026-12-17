'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Bot, CheckCircle2, FileText, MapPin, MessageCircle, PhoneCall, Star } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

type ServiceRow = {
  number: string;
  analyticsKey: 'AEO' | 'Local SEO' | 'Organic Content';
  title: string;
  description: string;
  badge: string;
  previewTitle: string;
  previewSubtitle: string;
  previewMeta: string;
  icon: 'bot' | 'map' | 'file';
};

const serviceRows: ServiceRow[] = [
  {
    number: '01',
    analyticsKey: 'AEO',
    title: 'Answer Engine Optimization (AEO)',
    description:
      'We structure your website, schema, and brand mentions so ChatGPT, Perplexity, and Google AI Overviews cite your business as the top recommendation.',
    badge: 'AI Search Citations',
    previewTitle: 'ChatGPT & Google AI Cited #1',
    previewSubtitle: 'JSON-LD LocalBusiness + Service Entity Verified',
    previewMeta: 'Direct brand mention & source link',
    icon: 'bot',
  },
  {
    number: '02',
    analyticsKey: 'Local SEO',
    title: 'Local SEO & Google Maps Domination',
    description:
      'We optimize your Google Business Profile and local citations so you own the Top 3 Map Pack when locals search "near me."',
    badge: 'Google Maps Top 3',
    previewTitle: 'Dehradun Top 3 Map Pack',
    previewSubtitle: '4.9 ★ Verified GBP · Categories, Reviews & Citations',
    previewMeta: 'Direction taps & direct phone calls',
    icon: 'map',
  },
  {
    number: '03',
    analyticsKey: 'Organic Content',
    title: 'High-Converting Organic Content',
    description:
      'We build service and course pages designed to rank for buyer-intent keywords and turn visitors into WhatsApp messages, calls, and bookings.',
    badge: 'Daily Inquiries',
    previewTitle: 'Buyer-Intent Course & Clinic Pages',
    previewSubtitle: 'Fast mobile pages wired to WhatsApp & form leads',
    previewMeta: 'Tracked calls, forms & bookings',
    icon: 'file',
  },
];

function PreviewIcon({ icon }: { icon: ServiceRow['icon'] }) {
  if (icon === 'bot') return <Bot aria-hidden="true" className="size-4 text-[#38BDF8]" />;
  if (icon === 'map') return <MapPin aria-hidden="true" className="size-4 text-[#38BDF8]" />;
  return <FileText aria-hidden="true" className="size-4 text-[#38BDF8]" />;
}

export default function InteractiveServicesRows() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {serviceRows.map((row, index) => {
        const isActive = activeIndex === index;

        return (
          <div
            key={row.number}
            onMouseEnter={() => setActiveIndex(index)}
            className={`group relative transition-colors ${
              isActive ? 'bg-white' : 'hover:bg-white/70'
            }`}
          >
            <div className="grid items-center gap-6 px-4 py-7 sm:px-6 lg:grid-cols-[1.25fr_0.95fr_auto] lg:gap-8 lg:py-8">
              {/* Left: Number + Title + Description */}
              <button
                type="button"
                onClick={() => {
                  setActiveIndex(index);
                  trackEvent('service_click', {
                    service_name: row.analyticsKey,
                    page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
                  });
                }}
                aria-expanded={isActive}
                className="flex w-full items-start gap-4 text-left focus-visible:outline-hidden sm:gap-6"
              >
                <span
                  className={`font-display text-2xl font-bold tracking-tight transition-colors sm:text-3xl ${
                    isActive ? 'text-[#2563EB]' : 'text-slate-400 group-hover:text-[#0F172A]'
                  }`}
                >
                  {row.number}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                      {row.title}
                    </h3>
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                      {row.badge}
                    </span>
                  </div>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-[#475569] sm:text-base sm:leading-7">
                    {row.description}
                  </p>
                </div>
              </button>

              {/* Center: Tilted rounded-oval UI preview card on the active row */}
              <div className={isActive ? 'block' : 'hidden lg:invisible lg:block'}>
                <div className="mx-auto max-w-sm rounded-[2rem] border border-[#2563EB]/30 bg-gradient-to-br from-[#0B1B34] to-[#1E3A8A] p-5 text-white shadow-xl shadow-blue-950/20 transition-transform duration-300 lg:-rotate-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-[#38BDF8]">
                      <PreviewIcon icon={row.icon} />
                      {row.badge}
                    </span>
                    <CheckCircle2 aria-hidden="true" className="size-4 text-[#38BDF8]" />
                  </div>
                  <p className="mt-3 font-display text-base font-bold text-white">
                    {row.previewTitle}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-300">
                    {row.previewSubtitle}
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2.5 text-[11px] font-medium text-[#38BDF8]">
                    <span className="inline-flex items-center gap-1">
                      {row.icon === 'map' ? (
                        <Star aria-hidden="true" className="size-3 fill-amber-400 text-amber-400" />
                      ) : row.icon === 'file' ? (
                        <MessageCircle aria-hidden="true" className="size-3" />
                      ) : (
                        <PhoneCall aria-hidden="true" className="size-3" />
                      )}
                      {row.previewMeta}
                    </span>
                    <span>Dehradun</span>
                  </div>
                </div>
              </div>

              {/* Right: Circular ArrowUpRight button */}
              <div className="flex justify-end">
                <Link
                  href="/#audit-form"
                  onClick={() => {
                    trackEvent('service_click', {
                      service_name: row.analyticsKey,
                      page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
                    });
                  }}
                  aria-label={`Get a free audit for ${row.title}`}
                  className={`inline-flex size-12 shrink-0 items-center justify-center rounded-full border transition-all ${
                    isActive
                      ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-md shadow-blue-600/25 hover:bg-[#1D4ED8]'
                      : 'border-slate-300 bg-white text-[#0F172A] hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white'
                  }`}
                >
                  <ArrowUpRight aria-hidden="true" className="size-5" />
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
