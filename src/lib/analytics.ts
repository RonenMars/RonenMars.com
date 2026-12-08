export type AnalyticsEvents = {
  contact_click: { location: string };
  project_click: { project: string };
  resume_download: { file: string };
  social_click: { network: 'github' | 'linkedin' | 'medium'; location: string };
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Public GA4 measurement ID, inlined at build time. Empty unless a production build sets PUBLIC_GA_ID. */
export const GA_ID: string = import.meta.env.PROD ? (import.meta.env.PUBLIC_GA_ID ?? '') : '';

const CONSENT_KEY = 'analytics-consent';

export type Consent = 'granted' | 'denied' | null;

export function getConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(value: 'granted' | 'denied'): void {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // storage blocked: the choice lasts for this page only
  }
}

/** Loads GA4. Call only after consent is granted. */
export function loadGA(): void {
  if (!GA_ID || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    // gtag.js needs the real `arguments` object, not a rest array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
}

/** Stops an already-loaded gtag.js from sending hits (GA's documented opt-out flag). */
export function setGADisabled(disabled: boolean): void {
  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = disabled;
}

/** Sends a GA4 event. No-op outside production, without PUBLIC_GA_ID, or unless consent is granted. */
export function track<E extends keyof AnalyticsEvents>(event: E, params: AnalyticsEvents[E]): void {
  if (!GA_ID || getConsent() !== 'granted') return;
  window.gtag?.('event', event, params);
}
