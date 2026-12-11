const GA_ID = 'G-E93VX3XDGP';

// Samo produkcija — localhost i preview deployi ne smiju u statistiku za EU projekt.
const HOSTS = ['radio-roza.org', 'www.radio-roza.org'];

type GaWindow = {
  dataLayer?: unknown[];
  [disableFlag: `ga-disable-${string}`]: boolean | undefined;
};

/** Postoji tek kad je skripta učitana, dakle nakon pristanka na produkciji. */
let gtag: ((...args: unknown[]) => void) | undefined;

/** Poziva se isključivo nakon pristanka: prije toga nema nijednog zahtjeva prema Googleu. */
export function enableAnalytics() {
  if (!HOSTS.includes(location.hostname)) return;

  const w = window as unknown as GaWindow;
  w[`ga-disable-${GA_ID}`] = false;
  if (gtag) return;

  const dataLayer = (w.dataLayer ??= []);
  // gtag.js prepoznaje samo `arguments` objekt, običan niz tiho ignorira
  gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  };

  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  gtag('js', new Date());
  // Šalje page_view samo za prvu stranicu; navigacije unutar SPA vidi trackPageView
  gtag('config', GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}

/**
 * Za navigacije unutar SPA. Oslanja se na to da je u GA streamu isključeno
 * "Page changes based on browser history events" — inače bi se brojalo dvaput.
 */
export function trackPageView() {
  gtag?.('event', 'page_view', { page_location: location.href, page_title: document.title });
}

/** Bez reloada, da se ne prekine player: skripta ostaje, ali više ništa ne šalje. */
export function disableAnalytics() {
  (window as unknown as GaWindow)[`ga-disable-${GA_ID}`] = true;

  const domain = location.hostname.replace(/^www\./, '');
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0];
    if (name !== '_ga' && !name.startsWith('_ga_')) continue;
    const expired = `${name}=; Max-Age=0; Path=/`;
    document.cookie = expired;
    document.cookie = `${expired}; Domain=.${domain}`;
  }
}
