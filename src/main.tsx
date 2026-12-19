import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import RouteExperience from './RouteExperience'
import { HOME_META, PLANNER_META, absoluteUrl } from './content/site'
import { applyThemePreference } from './utils/theme'

declare const __APP_BUILD_ID__: string;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    plausible?: (eventName: string, options?: { props?: AnalyticsParams }) => void;
  }
}

type AppRoute = 'landing' | 'planner';
type AnalyticsPrimitive = string | number | boolean;
type AnalyticsParams = Record<string, AnalyticsPrimitive>;

const resolveRoute = (pathname: string): AppRoute => {
  if (pathname === '/app' || pathname.startsWith('/app/')) {
    return 'planner';
  }
  return 'landing';
};

/** Each URL is served with its own head (see src/prerender.tsx). This keeps it right after in-app navigation. */
const setSeoForRoute = (route: AppRoute) => {
  const meta = route === 'planner' ? PLANNER_META : HOME_META;
  document.title = meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', absoluteUrl(meta.path));
};

const trackAnalyticsEvent = (eventName: string, params: AnalyticsParams) => {
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
  if (typeof window.plausible === 'function') {
    window.plausible(eventName, { props: params });
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }
  window.dispatchEvent(new CustomEvent('bedroomlayout:analytics', { detail: { eventName, params } }));
};

const route = resolveRoute(window.location.pathname);
applyThemePreference();

const rootElement = document.getElementById('root')!;
const app = (
  <StrictMode>
    <RouteExperience
      initialRoute={route}
      onSetSeoForRoute={setSeoForRoute}
      onTrackAnalyticsEvent={trackAnalyticsEvent}
    />
  </StrictMode>
);

// The home page arrives as complete HTML. The planner's HTML is only a
// placeholder for crawlers and slow connections, so it is replaced.
if (route === 'landing' && rootElement.dataset.prerendered === 'landing') {
  hydrateRoot(rootElement, app);
} else {
  rootElement.replaceChildren();
  createRoot(rootElement).render(app);
}

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register(`/sw.js?build=${encodeURIComponent(__APP_BUILD_ID__)}`)
  })
}
