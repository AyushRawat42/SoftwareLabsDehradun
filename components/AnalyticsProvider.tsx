'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';
import JourneyTracker from '@/components/analytics/JourneyTracker';
import { INTERNAL_USER_STORAGE_KEY, isInternalUser } from '@/lib/analytics';

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID?.trim();
const SHOULD_ENABLE_IN_ENV =
  process.env.NODE_ENV === 'production' ||
  process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true';

type GtagWindow = Window & {
  dataLayer?: Array<Record<string, unknown> | IArguments>;
  gtag?: (...args: unknown[]) => void;
  __slGa4Configured?: boolean;
};

function initGtagQueue(measurementId: string): void {
  if (typeof window === 'undefined') return;
  const win = window as GtagWindow;
  win.dataLayer = win.dataLayer || [];
  if (typeof win.gtag !== 'function') {
    win.gtag = function gtag() {
      // Push standard Arguments object so gtag.js processes queued calls in order.
      // eslint-disable-next-line prefer-rest-params
      win.dataLayer!.push(arguments);
    };
  }
  if (!win.__slGa4Configured) {
    win.__slGa4Configured = true;
    win.gtag('js', new Date());
    win.gtag('config', measurementId, { send_page_view: false });
  }
}

export default function AnalyticsProvider() {
  const [shouldLoadAnalytics, setShouldLoadAnalytics] = useState(false);

  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      const internalParam = url.searchParams.get('internal');

      if (internalParam === 'true') {
        try {
          window.localStorage.setItem(INTERNAL_USER_STORAGE_KEY, 'true');
        } catch {
          // Ignore storage errors in strict privacy modes.
        }
        url.searchParams.delete('internal');
        window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
      } else if (internalParam === 'false') {
        try {
          window.localStorage.removeItem(INTERNAL_USER_STORAGE_KEY);
        } catch {
          // Ignore storage errors in strict privacy modes.
        }
        url.searchParams.delete('internal');
        window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
      }
    } catch {
      // Ignore URL parsing errors.
    }

    if (SHOULD_ENABLE_IN_ENV && (GA_MEASUREMENT_ID || CLARITY_ID) && !isInternalUser()) {
      if (GA_MEASUREMENT_ID) {
        initGtagQueue(GA_MEASUREMENT_ID);
      }
      setShouldLoadAnalytics(true);
    }
  }, []);

  if (!shouldLoadAnalytics) {
    return null;
  }

  return (
    <>
      {GA_MEASUREMENT_ID ? (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`}
          strategy="afterInteractive"
        />
      ) : null}

      {CLARITY_ID ? (
        <Script id="clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", ${JSON.stringify(CLARITY_ID)});`}
        </Script>
      ) : null}

      <JourneyTracker />
    </>
  );
}
