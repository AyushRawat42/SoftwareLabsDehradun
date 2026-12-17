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
      setShouldLoadAnalytics(true);
    }
  }, []);

  if (!shouldLoadAnalytics) {
    return null;
  }

  return (
    <>
      {GA_MEASUREMENT_ID ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', ${JSON.stringify(GA_MEASUREMENT_ID)}, { send_page_view: false });`}
          </Script>
        </>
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
