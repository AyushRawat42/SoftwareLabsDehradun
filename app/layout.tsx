import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import type { ReactNode } from 'react';
import JourneyTracker from '@/components/analytics/JourneyTracker';
import Footer from '@/components/Footer';
import FloatingAuditCta from '@/components/FloatingAuditCta';
import { JsonLd, sitewideEntityGraph } from '@/components/JsonLd';
import Navbar from '@/components/Navbar';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/seo-config';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: '/favicon.svg' },
  authors: [{ name: SITE_NAME }],
  title: {
    default: 'Software Lab | SEO Agency in Dehradun & AEO Services',
    template: '%s | Software Lab',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: SITE_NAME,
    url: SITE_URL,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Software Lab — SEO Agency in Dehradun & AEO Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [DEFAULT_OG_IMAGE],
  },
  applicationName: SITE_NAME,
};

export const viewport: Viewport = {
  themeColor: '#0B1B34',
};

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID?.trim();
const ENABLE_LOCAL_ANALYTICS = process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true';
const SHOULD_RENDER_ANALYTICS =
  process.env.NODE_ENV === 'production' || ENABLE_LOCAL_ANALYTICS;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const hostGuard = ENABLE_LOCAL_ANALYTICS
    ? 'true'
    : '(window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1")';

  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        {SHOULD_RENDER_ANALYTICS && GA_MEASUREMENT_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`if (${hostGuard}) {
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('js', new Date());
                gtag('config', ${JSON.stringify(GA_MEASUREMENT_ID)}, { send_page_view: false });
              }`}
            </Script>
          </>
        ) : null}

        {SHOULD_RENDER_ANALYTICS && CLARITY_ID ? (
          <Script id="clarity-init" strategy="afterInteractive">
            {`if (${hostGuard}) {
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", ${JSON.stringify(CLARITY_ID)});
            }`}
          </Script>
        ) : null}

        <JourneyTracker />
        <JsonLd data={sitewideEntityGraph} />
        <Navbar />
        {children}
        <Footer />
        <FloatingAuditCta />
      </body>
    </html>
  );
}
