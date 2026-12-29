(() => {
  'use strict';

  const id = 'G-Z9276ZM1YB';
  const root = 'https://avivmatsa-code.github.io/amis-risk-management-system/';
  const title = 'Risk Management';
  const legacyConsentKey = 'avivmatsa.amis-risk-management-system.analytics-consent.v1';
  const consentKey = 'avivmatsa.amis-risk-management-system.analytics-consent.v2';
  const cfToken = '1a2aee9471fe43d6b9db43bc59f506eb';
  const cookiePrefix = 'aviv_amis_risk_management_system';
  const cookiePath = '/amis-risk-management-system/';
  // No reliable region signal: explicit consent everywhere. Fail closed on other
  // paths, query/hash, browser privacy preference or a non-origin-only referrer.
  const safeLocation = () => location.origin === 'https://avivmatsa-code.github.io' &&
    location.pathname === cookiePath && !location.search && !location.hash;
  const privacySignal = () => navigator.globalPrivacyControl === true ||
    navigator.doNotTrack === '1' || navigator.doNotTrack === 'yes' || window.doNotTrack === '1';
  const safeReferrer = () => {
    if (!document.referrer) return true;
    try {
      const ref = new URL(document.referrer);
      return ['http:', 'https:'].includes(ref.protocol) && !ref.username && !ref.password &&
        ref.pathname === '/' && !ref.search && !ref.hash;
    } catch { return false; }
  };
  if (!safeLocation()) return;
  const panel = document.getElementById('analytics-consent');
  const settings = document.getElementById('analytics-settings');
  const status = document.getElementById('analytics-status');
  const accept = document.getElementById('analytics-accept');
  const decline = document.getElementById('analytics-decline');
  const heading = document.getElementById('analytics-consent-title');

  if (!panel || !settings || !status || !accept || !decline || !heading) return;

  const disableKey = 'ga-disable-' + id;
  let activated = false;
  let loader = null;
  let cfLoader = null;
  let cfStarted = false;
  let transportBlocked = false;
  let withdrawn = false;

  const readChoice = () => {
    try {
      const value = localStorage.getItem(consentKey);
      if (value === 'granted' || value === 'denied') return value;
      // Retain old refusals. Old Google-only grants do not authorize Cloudflare.
      return localStorage.getItem(legacyConsentKey) === 'denied' ? 'denied' : null;
    } catch { return null; }
  };
  let choice = readChoice();
  // Basic consent mode: no tag, request or Analytics storage until opt-in.
  window[disableKey] = true;

  const saveChoice = value => {
    try {
      localStorage.setItem(consentKey, value);
      return localStorage.getItem(consentKey) === value;
    } catch { return false; }
  };

  const render = () => {
    settings.hidden = false;
    settings.setAttribute('aria-expanded', String(!panel.hidden));
    accept.disabled = privacySignal() || !safeReferrer();
    status.textContent = privacySignal() ? 'מדידה חסומה לפי הגדרת הפרטיות בדפדפן'
      : !safeReferrer() ? 'מדידה חסומה בביקור זה לשמירה על הפרטיות'
      : choice === 'granted' && withdrawn
      ? 'ההעדפה נשמרה, המדידה תתחדש בטעינת האתר הבאה'
      : choice === 'granted'
      ? 'המדידה אושרה'
      : choice === 'denied' ? 'המדידה לא אושרה' : 'טרם נבחרה העדפת מדידה';
  };

  const hidePanel = () => { panel.hidden = true; render(); };
  const showPanel = () => {
    panel.hidden = false;
    render();
    heading.focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'start', behavior: 'instant' });
  };

  const originReferrer = () => '';

  const clearAnalyticsCookies = () => {
    // Never delete cookies from other apps sharing the github.io host.
    const cookieNames = document.cookie.split(';').map(c => c.split('=')[0].trim())
      .filter(name => /^aviv_amis_risk_management_system_(ga(?:_[A-Za-z0-9_]+)?|gac(?:_[A-Za-z0-9_]+)?)$/.test(name));
    for (const name of cookieNames) {
      for (const path of [cookiePath, '/']) {
        document.cookie = name + '=; Max-Age=0; Path=' + path + '; SameSite=Lax; Secure';
      }
    }
  };

  const disable = () => {
    window[disableKey] = true;
    // If a grant was withdrawn while the tag was active, remove our loader,
    // stop future hits and clear only our site's prefixed Analytics cookies.
    if (activated) withdrawn = true;
    if (loader) { loader.remove(); loader = null; }
    if (cfLoader) { cfLoader.remove(); cfLoader = null; }
    if (cfStarted && !transportBlocked) {
      // Removing an executed beacon alone does not remove its unload handlers.
      // This local-only app has no external business-data transports. A second,
      // irreversible-for-this-page CSP blocks future provider beacon transports.
      const policy = document.createElement('meta');
      policy.httpEquiv = 'Content-Security-Policy';
      policy.content = "connect-src 'self'; img-src 'self' data: blob:";
      document.head.appendChild(policy);
      transportBlocked = true;
    }
    clearAnalyticsCookies();
    activated = false;
  };

  const enable = () => {
    if (choice !== 'granted' || activated || withdrawn || !safeLocation() || privacySignal() || !safeReferrer()) return;
    activated = true;
    window[disableKey] = false;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    const privacyConfig = {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      send_page_view: false,
      page_location: root,
      page_title: title,
      page_referrer: originReferrer(),
      cookie_prefix: cookiePrefix,
      cookie_path: cookiePath,
      cookie_domain: 'none',
      cookie_expires: 2592000,
      cookie_update: false,
      cookie_flags: 'SameSite=Lax;Secure'
    };
    gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    gtag('consent', 'update', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    // Apply privacy settings to automatic events too; never expose the live URL.
    gtag('set', privacyConfig);
    gtag('js', new Date());
    gtag('config', id, privacyConfig);
    gtag('event', 'page_view', {
      send_to: id, page_location: root, page_title: title,
      page_referrer: privacyConfig.page_referrer
    });

    loader = document.createElement('script');
    loader.async = true;
    loader.referrerPolicy = 'no-referrer';
    loader.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(loader);

    // Same authorized github.io host token as the AMIS public noise app.
    // Cloudflare RUM has no cookie storage; disable SPA page tracking.
    cfLoader = document.createElement('script');
    cfLoader.type = 'module';
    cfLoader.referrerPolicy = 'origin';
    cfLoader.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    cfLoader.setAttribute('data-cf-beacon', JSON.stringify({ token: cfToken, spa: false }));
    cfStarted = true;
    document.head.appendChild(cfLoader);
  };

  settings.addEventListener('click', () => {
    if (panel.hidden) showPanel(); else hidePanel();
  });
  accept.addEventListener('click', () => {
    if (privacySignal() || !safeLocation() || !safeReferrer()) return;
    choice = 'granted';
    const persisted = saveChoice(choice);
    if (!persisted) choice = null;
    hidePanel();
    if (persisted) enable();
    settings.focus({ preventScroll: true });
  });
  decline.addEventListener('click', () => {
    choice = 'denied';
    saveChoice(choice);
    disable();
    hidePanel();
    // No forced reload: protect unsaved work in the local app.
    settings.focus({ preventScroll: true });
  });
  window.addEventListener('storage', event => {
    if (event.key !== consentKey && event.key !== legacyConsentKey && event.key !== null) return;
    choice = readChoice();
    if (choice !== 'granted' && activated) disable();
    panel.hidden = choice !== null;
    render();
  });

  // No URL or interaction event is sent. Disable if navigation adds a query or hash.
  const guardLocation = () => {
    if (activated && (!safeLocation() || privacySignal() || !safeReferrer())) disable();
  };
  window.addEventListener('hashchange', guardLocation);
  window.addEventListener('popstate', guardLocation);
  panel.hidden = choice !== null || privacySignal() || !safeReferrer();
  render();
  if (choice === 'granted') enable();
  else clearAnalyticsCookies();
  if (privacySignal()) clearAnalyticsCookies();
})();
