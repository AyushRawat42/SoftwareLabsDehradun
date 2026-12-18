'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import {
  isTrackingEnabled,
  setClarityTag,
  trackEvent,
  trackPageView,
} from '@/lib/analytics';

const SCROLL_MILESTONES = [25, 50, 75, 90] as const;

const AI_REFERRER_DOMAINS = [
  'chatgpt.com',
  'chat.openai.com',
  'perplexity.ai',
  'claude.ai',
  'gemini.google.com',
  'copilot.microsoft.com',
] as const;

const AI_REFERRAL_STORAGE_KEY = 'tsl_ai_referral_tracked';

function matchAiReferrer(referrer: string): string | null {
  if (!referrer) return null;
  try {
    const hostname = new URL(referrer).hostname.toLowerCase();
    for (const domain of AI_REFERRER_DOMAINS) {
      if (hostname === domain || hostname.endsWith(`.${domain}`)) {
        return domain;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export default function JourneyTracker() {
  const pathname = usePathname() || '/';
  const lastTrackedPathRef = useRef<string | null>(null);
  const firedMilestonesRef = useRef<Set<number>>(new Set());

  // Track clean GA4 page_view on initial load and client-side App Router navigation without double-firing.
  useEffect(() => {
    if (lastTrackedPathRef.current === pathname) return;
    lastTrackedPathRef.current = pathname;
    firedMilestonesRef.current = new Set();
    trackPageView(pathname);
  }, [pathname]);

  // Track AI search referral once per browser session.
  useEffect(() => {
    if (!isTrackingEnabled()) return;

    try {
      if (sessionStorage.getItem(AI_REFERRAL_STORAGE_KEY)) return;
      const aiSource = matchAiReferrer(document.referrer);
      if (!aiSource) return;

      sessionStorage.setItem(AI_REFERRAL_STORAGE_KEY, aiSource);
      trackEvent('ai_referral_visit', {
        ai_source: aiSource,
        page_path: pathname,
      });
      setClarityTag('ai_referrer', aiSource);
    } catch {
      // Ignore storage or referrer access errors.
    }
  }, [pathname]);

  // Track scroll depth milestones (25, 50, 75, 90%) once per route visit.
  useEffect(() => {
    if (!isTrackingEnabled()) return;

    let rafId: number | null = null;

    const checkScrollDepth = () => {
      rafId = null;
      const docEl = document.documentElement;
      const scrollable = docEl.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const percent = Math.min(100, Math.round((window.scrollY / scrollable) * 100));

      for (const milestone of SCROLL_MILESTONES) {
        if (percent >= milestone && !firedMilestonesRef.current.has(milestone)) {
          firedMilestonesRef.current.add(milestone);
          trackEvent('scroll_milestone', {
            percent_scrolled: milestone,
            page_path: pathname,
          });
        }
      }
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(checkScrollDepth);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [pathname]);

  return null;
}
