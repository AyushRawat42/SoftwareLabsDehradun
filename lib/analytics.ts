type AnalyticsWindow = Window & {
  dataLayer?: Array<Record<string, unknown> | IArguments>;
  gtag?: (...args: unknown[]) => void;
  clarity?: (command: string, ...args: unknown[]) => void;
  __slGa4Configured?: boolean;
};

export type AnalyticsEventParams = Record<string, string | number | boolean | undefined>;

export const INTERNAL_USER_STORAGE_KEY = 'sl_internal_user';

const PII_KEY_PATTERN = /^(name|full_name|email|phone|whatsapp|contact|message)$/i;
const USE_BEACON_EVENTS = new Set(['generate_lead', 'whatsapp_click', 'phone_click']);

/**
 * Returns true for internal team devices (opted out via `sl_internal_user`)
 * or local development hosts (`localhost` / `127.0.0.1`).
 */
export function isInternalUser(): boolean {
  if (typeof window === 'undefined') return false;

  const hostname = window.location.hostname;
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return true;
  }

  try {
    return window.localStorage.getItem(INTERNAL_USER_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * Checks whether analytics tracking should run in the current browser context.
 */
export function isTrackingEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  if (isInternalUser()) return false;

  if (process.env.NODE_ENV === 'production') return true;
  return process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true';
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
 * Returns immediately for internal team users or localhost.
 */
export function trackEvent(eventName: string, params?: AnalyticsEventParams): void {
  try {
    if (typeof window === 'undefined') return;
    if (isInternalUser() || !isTrackingEnabled()) return;

    const win = window as AnalyticsWindow;
    const cleanParams = sanitizeParams(params);

    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push({
      event: eventName,
      ...cleanParams,
    });

    if (typeof win.gtag === 'function') {
      win.gtag('event', eventName, {
        ...cleanParams,
        ...(USE_BEACON_EVENTS.has(eventName) ? { transport_type: 'beacon' } : {}),
      });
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
    if (typeof window === 'undefined') return;
    if (isInternalUser() || !isTrackingEnabled()) return;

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
    if (typeof window === 'undefined') return;
    if (isInternalUser() || !isTrackingEnabled()) return;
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
