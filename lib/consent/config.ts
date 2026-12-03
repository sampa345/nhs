export type CmpMode =
  | 'google-privacy-messaging'
  | 'cookieyes'
  | 'cookiebot'
  | 'local-consent-mode';

export interface ConsentCategories {
  necessary: true;
  analytics: boolean;
  advertising: boolean;
  functional: boolean;
}

export interface StoredConsentRecord {
  version: number;
  updatedAt: string;
  expiresAt: string;
  categories: ConsentCategories;
}

export interface ConsentModeSignals {
  ad_storage: 'granted' | 'denied';
  ad_user_data: 'granted' | 'denied';
  ad_personalization: 'granted' | 'denied';
  analytics_storage: 'granted' | 'denied';
  functionality_storage: 'granted' | 'denied';
  personalization_storage: 'granted' | 'denied';
  security_storage: 'granted' | 'denied';
}

export const CONSENT_STORAGE_KEY = 'nhs_cmp_consent_v1';
export const CONSENT_SCHEMA_VERSION = 1;
export const CONSENT_TTL_DAYS = 180;

export const DEFAULT_CONSENT_CATEGORIES: ConsentCategories = {
  necessary: true,
  analytics: false,
  advertising: false,
  functional: false,
};

export function getConsentEnvConfig() {
  const gaMeasurementId = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? '').trim();
  const adsenseClientId = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? '').trim();
  const cmpProvider = (process.env.NEXT_PUBLIC_CMP_PROVIDER ?? 'auto').trim().toLowerCase();
  const cookieYesId = (process.env.NEXT_PUBLIC_COOKIEYES_ID ?? '').trim();
  const cookieBotId = (process.env.NEXT_PUBLIC_COOKIEBOT_ID ?? '').trim();

  let activeCmpMode: CmpMode = 'local-consent-mode';

  if (cmpProvider === 'google-privacy-messaging' && adsenseClientId) {
    activeCmpMode = 'google-privacy-messaging';
  } else if (cmpProvider === 'cookieyes' && cookieYesId) {
    activeCmpMode = 'cookieyes';
  } else if (cmpProvider === 'cookiebot' && cookieBotId) {
    activeCmpMode = 'cookiebot';
  } else if (cmpProvider === 'auto') {
    if (adsenseClientId) {
      activeCmpMode = 'google-privacy-messaging';
    } else if (cookieYesId) {
      activeCmpMode = 'cookieyes';
    } else if (cookieBotId) {
      activeCmpMode = 'cookiebot';
    }
  }

  return {
    gaMeasurementId,
    adsenseClientId,
    adsensePublisherNumber: adsenseClientId.replace(/^ca-/, ''),
    cookieYesId,
    cookieBotId,
    activeCmpMode,
  };
}

export function toConsentModeSignals(categories: ConsentCategories): ConsentModeSignals {
  return {
    ad_storage: categories.advertising ? 'granted' : 'denied',
    ad_user_data: categories.advertising ? 'granted' : 'denied',
    ad_personalization: categories.advertising ? 'granted' : 'denied',
    analytics_storage: categories.analytics ? 'granted' : 'denied',
    functionality_storage: categories.functional ? 'granted' : 'denied',
    personalization_storage: categories.functional ? 'granted' : 'denied',
    security_storage: 'granted',
  };
}

/**
 * Synchronous inline Google Consent Mode v2 initialization script.
 * Must run in <head> before any Google tag or certified CMP script executes.
 * Sets denied defaults globally so UK, EEA, Swiss, and all other visitors
 * never have optional storage enabled prior to valid consent.
 */
export const CONSENT_MODE_DEFAULT_SCRIPT = `(function(){window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments);}window.gtag=window.gtag||gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted',wait_for_update:500});})();`;
