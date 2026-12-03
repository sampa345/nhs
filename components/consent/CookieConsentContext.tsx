'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import {
  CONSENT_SCHEMA_VERSION,
  CONSENT_STORAGE_KEY,
  CONSENT_TTL_DAYS,
  DEFAULT_CONSENT_CATEGORIES,
  getConsentEnvConfig,
  toConsentModeSignals,
  type CmpMode,
  type ConsentCategories,
  type StoredConsentRecord,
} from '@/lib/consent/config';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __tcfapi?: (
      command: string,
      version: number,
      callback: (tcData: TcfData, success: boolean) => void
    ) => void;
    googlefc?: {
      callbackQueue?: Array<() => void>;
      showRevocationMessage?: () => void;
    };
    revisitCkyConsent?: () => void;
    Cookiebot?: {
      renew?: () => void;
      consent?: {
        necessary?: boolean;
        preferences?: boolean;
        statistics?: boolean;
        marketing?: boolean;
      };
    };
  }
}

interface TcfData {
  eventStatus?: string;
  gdprApplies?: boolean;
  purpose?: {
    consents?: Record<number, boolean>;
  };
}

interface CookieConsentContextValue {
  activeCmpMode: CmpMode;
  categories: ConsentCategories;
  hasDecision: boolean;
  bannerVisible: boolean;
  settingsOpen: boolean;
  isHydrated: boolean;
  acceptAll: () => void;
  rejectOptional: () => void;
  savePreferences: (next: Omit<ConsentCategories, 'necessary'>) => void;
  openSettings: () => void;
  closeSettings: () => void;
}

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

const emptySubscribe = () => () => {};
const localConsentListeners = new Set<() => void>();
let cachedRawStorage: string | null | undefined;
let cachedParsedRecord: StoredConsentRecord | null = null;

function subscribeLocalConsent(listener: () => void) {
  localConsentListeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === CONSENT_STORAGE_KEY) {
      cachedRawStorage = undefined;
      listener();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    localConsentListeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

function getLocalConsentSnapshot(): StoredConsentRecord | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw === cachedRawStorage) {
      return cachedParsedRecord;
    }
    cachedRawStorage = raw;
    if (!raw) {
      cachedParsedRecord = null;
      return null;
    }
    const parsed = JSON.parse(raw) as StoredConsentRecord;
    if (
      !parsed ||
      parsed.version !== CONSENT_SCHEMA_VERSION ||
      !parsed.categories ||
      !parsed.expiresAt
    ) {
      cachedParsedRecord = null;
      return null;
    }
    const expiresMs = Date.parse(parsed.expiresAt);
    if (!Number.isFinite(expiresMs) || expiresMs <= Date.now()) {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
      cachedRawStorage = null;
      cachedParsedRecord = null;
      return null;
    }
    cachedParsedRecord = {
      version: CONSENT_SCHEMA_VERSION,
      updatedAt: parsed.updatedAt,
      expiresAt: parsed.expiresAt,
      categories: {
        necessary: true,
        analytics: Boolean(parsed.categories.analytics),
        advertising: Boolean(parsed.categories.advertising),
        functional: Boolean(parsed.categories.functional),
      },
    };
    return cachedParsedRecord;
  } catch {
    cachedParsedRecord = null;
    return null;
  }
}

function getServerConsentSnapshot(): StoredConsentRecord | null {
  return null;
}

function pushConsentUpdate(categories: ConsentCategories) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtagProxy(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }
  window.gtag('consent', 'update', toConsentModeSignals(categories));
}

function clearOptionalAnalyticsCookies() {
  if (typeof document === 'undefined') return;
  const cookieNames = document.cookie
    .split(';')
    .map((c) => c.trim().split('=')[0])
    .filter((name) => name === '_ga' || name === '_gid' || name.startsWith('_ga_'));

  const hostname = window.location.hostname;
  const domainParts = hostname.split('.');
  const candidateDomains = [undefined, hostname];
  if (domainParts.length >= 2) {
    candidateDomains.push(`.${domainParts.slice(-2).join('.')}`);
  }

  for (const name of cookieNames) {
    for (const domain of candidateDomains) {
      const domainAttr = domain ? `; domain=${domain}` : '';
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}; SameSite=Lax`;
    }
  }
}

function writeStoredConsent(categories: ConsentCategories) {
  if (typeof window === 'undefined') return;
  const now = new Date();
  const expires = new Date(now.getTime() + CONSENT_TTL_DAYS * 24 * 60 * 60 * 1000);
  const record: StoredConsentRecord = {
    version: CONSENT_SCHEMA_VERSION,
    updatedAt: now.toISOString(),
    expiresAt: expires.toISOString(),
    categories: {
      necessary: true,
      analytics: categories.analytics,
      advertising: categories.advertising,
      functional: categories.functional,
    },
  };
  try {
    const serialized = JSON.stringify(record);
    window.localStorage.setItem(CONSENT_STORAGE_KEY, serialized);
    cachedRawStorage = serialized;
    cachedParsedRecord = record;
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
  localConsentListeners.forEach((listener) => listener());
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const { activeCmpMode } = useMemo(() => getConsentEnvConfig(), []);
  const isHydrated = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const localSavedRecord = useSyncExternalStore(
    subscribeLocalConsent,
    getLocalConsentSnapshot,
    getServerConsentSnapshot
  );

  const [externalState, setExternalState] = useState<{
    hasDecision: boolean;
    categories: ConsentCategories;
  }>({
    hasDecision: false,
    categories: DEFAULT_CONSENT_CATEGORIES,
  });
  const [settingsOpen, setSettingsOpen] = useState(false);

  const categories =
    activeCmpMode === 'local-consent-mode'
      ? (localSavedRecord?.categories ?? DEFAULT_CONSENT_CATEGORIES)
      : externalState.categories;

  const hasDecision =
    activeCmpMode === 'local-consent-mode'
      ? Boolean(localSavedRecord)
      : externalState.hasDecision;

  // Synchronize saved local consent to Google Consent Mode v2 on mount/change
  useEffect(() => {
    if (activeCmpMode !== 'local-consent-mode') return;
    if (localSavedRecord) {
      pushConsentUpdate(localSavedRecord.categories);
    }
  }, [activeCmpMode, localSavedRecord]);

  // Bind external certified CMP listeners (Google Privacy & Messaging / Cookiebot)
  useEffect(() => {
    if (activeCmpMode === 'google-privacy-messaging') {
      const handleTcf = () => {
        if (typeof window.__tcfapi !== 'function') return false;
        window.__tcfapi('addEventListener', 2, (tcData, success) => {
          if (!success) return;
          if (
            tcData.eventStatus === 'tcloaded' ||
            tcData.eventStatus === 'useractioncomplete'
          ) {
            const consents = tcData.purpose?.consents ?? {};
            const hasStorage = Boolean(consents[1]);
            const hasAds = hasStorage && Boolean(consents[3] || consents[4]);
            const hasAnalytics = hasStorage && Boolean(consents[8] || consents[10]);
            const next: ConsentCategories = {
              necessary: true,
              analytics: hasAnalytics,
              advertising: hasAds,
              functional: hasStorage,
            };
            setExternalState({ hasDecision: true, categories: next });
            pushConsentUpdate(next);
            if (!next.analytics) {
              clearOptionalAnalyticsCookies();
            }
          }
        });
        return true;
      };

      if (!handleTcf()) {
        const timer = window.setInterval(() => {
          if (handleTcf()) {
            window.clearInterval(timer);
          }
        }, 300);
        const stop = window.setTimeout(() => window.clearInterval(timer), 10000);
        return () => {
          window.clearInterval(timer);
          window.clearTimeout(stop);
        };
      }
    }

    if (activeCmpMode === 'cookiebot') {
      const syncCookiebot = () => {
        const c = window.Cookiebot?.consent;
        if (!c) return;
        const next: ConsentCategories = {
          necessary: true,
          analytics: Boolean(c.statistics),
          advertising: Boolean(c.marketing),
          functional: Boolean(c.preferences),
        };
        setExternalState({ hasDecision: true, categories: next });
        pushConsentUpdate(next);
        if (!next.analytics) {
          clearOptionalAnalyticsCookies();
        }
      };

      window.addEventListener('CookiebotOnAccept', syncCookiebot);
      window.addEventListener('CookiebotOnDecline', syncCookiebot);
      return () => {
        window.removeEventListener('CookiebotOnAccept', syncCookiebot);
        window.removeEventListener('CookiebotOnDecline', syncCookiebot);
      };
    }
  }, [activeCmpMode]);

  const applyLocalDecision = useCallback((next: ConsentCategories) => {
    setSettingsOpen(false);
    writeStoredConsent(next);
    pushConsentUpdate(next);
    if (!next.analytics) {
      clearOptionalAnalyticsCookies();
    }
  }, []);

  const acceptAll = useCallback(() => {
    applyLocalDecision({
      necessary: true,
      analytics: true,
      advertising: true,
      functional: true,
    });
  }, [applyLocalDecision]);

  const rejectOptional = useCallback(() => {
    applyLocalDecision({
      necessary: true,
      analytics: false,
      advertising: false,
      functional: false,
    });
  }, [applyLocalDecision]);

  const savePreferences = useCallback(
    (next: Omit<ConsentCategories, 'necessary'>) => {
      applyLocalDecision({
        necessary: true,
        analytics: next.analytics,
        advertising: next.advertising,
        functional: next.functional,
      });
    },
    [applyLocalDecision]
  );

  const openSettings = useCallback(() => {
    if (activeCmpMode === 'google-privacy-messaging' && typeof window !== 'undefined') {
      window.googlefc = window.googlefc || {};
      window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
      if (typeof window.googlefc.showRevocationMessage === 'function') {
        window.googlefc.callbackQueue.push(window.googlefc.showRevocationMessage);
        return;
      }
    }
    if (activeCmpMode === 'cookieyes' && typeof window.revisitCkyConsent === 'function') {
      window.revisitCkyConsent();
      return;
    }
    if (activeCmpMode === 'cookiebot' && typeof window.Cookiebot?.renew === 'function') {
      window.Cookiebot.renew();
      return;
    }
    setSettingsOpen(true);
  }, [activeCmpMode]);

  const closeSettings = useCallback(() => {
    setSettingsOpen(false);
  }, []);

  const bannerVisible =
    isHydrated &&
    activeCmpMode === 'local-consent-mode' &&
    !hasDecision &&
    !settingsOpen;

  const value = useMemo<CookieConsentContextValue>(
    () => ({
      activeCmpMode,
      categories,
      hasDecision,
      bannerVisible,
      settingsOpen,
      isHydrated,
      acceptAll,
      rejectOptional,
      savePreferences,
      openSettings,
      closeSettings,
    }),
    [
      activeCmpMode,
      categories,
      hasDecision,
      bannerVisible,
      settingsOpen,
      isHydrated,
      acceptAll,
      rejectOptional,
      savePreferences,
      openSettings,
      closeSettings,
    ]
  );

  return (
    <CookieConsentContext.Provider value={value}>
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error('useCookieConsent must be used within CookieConsentProvider');
  }
  return ctx;
}
