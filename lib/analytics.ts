type AnalyticsWindow = Window & {
  dataLayer?: Object[];
  gtag?: (...args: unknown[]) => void;
  clarity?: (command: string, ...args: unknown[]) => void;
};

export type AnalyticsEventParams = Record<string, string | number | boolean | undefined>;

const PII_KEY_PATTERN = /^(name|full_name|email|phone|whatsapp|contact|message)$/i;

/**
 * Checks whether analytics tracking should run in the current browser context.
 * Blocks localhost hits unless NEXT_PUBLIC_ENABLE_ANALYTICS is explicitly "true".
 */
export function isTrackingEnabled(): boolean {
  if (typeof window === 'undefined') return false;

  const enableLocal = process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true';
  if (enableLocal) return true;

  if (process.env.NODE_ENV !== 'production') return false;

  const hostname = window.location.hostname;
  return hostname !== 'localhost' && hostname !== '127.0.0.1';
}

function sanitizeParams(params?: AnalyticsEventParams): Record<string, string | number | boolean> {
  if (!params) return {};

  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || PII_KEY_PATTERN.test(key)) continue;
    if (typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) continue;
    clean[key] = value;
  }
  return clean;
}

/**
 * Safely sends a custom GA4 event without throwing when blockers are active.
 */
export function trackEvent(eventName: string, params?: AnalyticsEventParams): void {
  try {
    if (!isTrackingEnabled()) return;

    const win = window as AnalyticsWindow;
    const cleanParams = sanitizeParams(params);

    if (typeof win.gtag === 'function') {
      win.gtag('event', eventName, cleanParams);
    }
  } catch {
    // Ignore tracking errors (e.g., strict content blockers).
  }
}

/**
 * Safely records a GA4 page_view on initial load and App Router transitions.
 */
export function trackPageView(pagePath: string): void {
  try {
    if (!isTrackingEnabled()) return;

    const win = window as AnalyticsWindow;
    if (typeof win.gtag === 'function') {
      win.gtag('event', 'page_view', {
        page_path: pagePath,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
  } catch {
    // Ignore tracking errors.
  }
}

/**
 * Safely sets a Microsoft Clarity session tag without passing PII.
 */
export function setClarityTag(key: string, value: string): void {
  try {
    if (!isTrackingEnabled()) return;
    if (PII_KEY_PATTERN.test(key)) return;

    const win = window as AnalyticsWindow;
    if (typeof win.clarity === 'function') {
      win.clarity('set', key, value);
    }
  } catch {
    // Ignore tracking errors.
  }
}

export interface LeadConversionPayload {
  formSource: string;
  pagePath?: string;
}

/**
 * Fires GA4 `generate_lead` and tags the Microsoft Clarity session as `converted_lead`
 * strictly after a confirmed HTTP 200 form submission.
 */
export function trackLeadConversion({ formSource, pagePath }: LeadConversionPayload): void {
  const resolvedPath =
    pagePath || (typeof window !== 'undefined' ? window.location.pathname : '/');

  trackEvent('generate_lead', {
    form_source: formSource,
    page_path: resolvedPath,
  });

  setClarityTag('converted_lead', 'true');
}
