'use client';

import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { getConsentEnvConfig } from '@/lib/consent/config';
import { useCookieConsent } from './CookieConsentContext';

function Ga4PageViewTracker({
  gaId,
  ready,
}: {
  gaId: string;
  ready: boolean;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!ready || !gaId || typeof window.gtag !== 'function') return;
    const query = searchParams?.toString();
    const url = query ? `${pathname}?${query}` : pathname;
    if (lastTrackedRef.current === url) return;
    lastTrackedRef.current = url;
    window.gtag('event', 'page_view', {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [ready, gaId, pathname, searchParams]);

  return null;
}

export function GoogleTagsManager() {
  const { activeCmpMode, categories, isHydrated } = useCookieConsent();
  const env = useMemo(() => getConsentEnvConfig(), []);
  const [gaScriptLoaded, setGaScriptLoaded] = useState(false);
  const gaConfiguredRef = useRef(false);

  const shouldLoadGa4 =
    isHydrated &&
    Boolean(env.gaMeasurementId) &&
    categories.analytics === true;

  const gaReady = shouldLoadGa4 && gaScriptLoaded;

  return (
    <>
      {/* Certified CMP Scripts (only loaded when configured via env vars) */}
      {activeCmpMode === 'google-privacy-messaging' && env.adsensePublisherNumber && (
        <Script
          id="google-privacy-messaging"
          src={`https://fundingchoicesmessages.google.com/i/${env.adsensePublisherNumber}?ers=2`}
          strategy="afterInteractive"
        />
      )}

      {activeCmpMode === 'cookieyes' && env.cookieYesId && (
        <Script
          id="cookieyes"
          src={`https://cdn-cookieyes.com/client_data/${env.cookieYesId}/script.js`}
          strategy="afterInteractive"
        />
      )}

      {activeCmpMode === 'cookiebot' && env.cookieBotId && (
        <Script
          id="Cookiebot"
          src="https://consent.cookiebot.com/uc.js"
          data-cbid={env.cookieBotId}
          data-blockingmode="auto"
          strategy="afterInteractive"
        />
      )}

      {/* Google AdSense script (loaded only when Publisher ID is configured; reads IAB TCF / Consent Mode) */}
      {env.adsenseClientId && (
        <Script
          id="google-adsense"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${env.adsenseClientId}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      )}

      {/* Google Analytics 4 (strictly gated until analytics consent is granted) */}
      {shouldLoadGa4 && (
        <>
          <Script
            id="nhs-ga4-script"
            src={`https://www.googletagmanager.com/gtag/js?id=${env.gaMeasurementId}`}
            strategy="afterInteractive"
            onLoad={() => {
              if (!gaConfiguredRef.current && typeof window.gtag === 'function') {
                gaConfiguredRef.current = true;
                window.gtag('js', new Date());
                window.gtag('config', env.gaMeasurementId, {
                  send_page_view: false,
                });
              }
              setGaScriptLoaded(true);
            }}
          />
          <Suspense fallback={null}>
            <Ga4PageViewTracker gaId={env.gaMeasurementId} ready={gaReady} />
          </Suspense>
        </>
      )}
    </>
  );
}
