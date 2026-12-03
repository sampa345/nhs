'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { ConsentCategories } from '@/lib/consent/config';
import { useCookieConsent } from './CookieConsentContext';

function CookieSettingsDialog({
  initialCategories,
  onAcceptAll,
  onRejectOptional,
  onSavePreferences,
  onClose,
}: {
  initialCategories: ConsentCategories;
  onAcceptAll: () => void;
  onRejectOptional: () => void;
  onSavePreferences: (next: Omit<ConsentCategories, 'necessary'>) => void;
  onClose: () => void;
}) {
  const [analytics, setAnalytics] = useState(initialCategories.analytics);
  const [advertising, setAdvertising] = useState(initialCategories.advertising);
  const [functional, setFunctional] = useState(initialCategories.functional);
  const dialogHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    dialogHeadingRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 sm:items-center sm:p-4"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-settings-heading"
        className="max-h-[90dvh] w-full overflow-y-auto rounded-t-2xl border border-slate-200 bg-white p-5 shadow-xl sm:max-w-2xl sm:rounded-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2
              id="cookie-settings-heading"
              ref={dialogHeadingRef}
              tabIndex={-1}
              className="font-display text-lg font-bold text-[#2F3432] outline-none sm:text-xl"
            >
              Cookie Settings
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Manage your privacy preferences for NHS Staff Calculator. Optional categories remain disabled unless you choose to enable them.{' '}
              <Link
                href="/cookie-policy/"
                onClick={onClose}
                className="font-semibold text-[#0074BA] hover:underline"
              >
                Read our Cookie Policy
              </Link>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Return to website without accepting optional cookies"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-[#2F3432]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {/* Strictly Necessary */}
          <div className="rounded-xl border border-slate-200 bg-[#F3F4F6] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold text-[#2F3432] sm:text-base">
                Strictly Necessary Cookies
              </h3>
              <span className="rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#149777]">
                Always Active
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
              These cookies are required for essential website functionality, security and consent preference management.
            </p>
          </div>

          {/* Analytics Cookies */}
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <label
                  htmlFor="consent-toggle-analytics"
                  className="font-display text-sm font-bold text-[#2F3432] sm:text-base"
                >
                  Analytics Cookies
                </label>
                <p className="mt-0.5 text-xs text-slate-500">
                  Example: Google Analytics 4
                </p>
              </div>
              <input
                id="consent-toggle-analytics"
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="h-5 w-5 shrink-0 cursor-pointer accent-[#149777]"
              />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
              These cookies help us understand how visitors use NHS Staff Calculator and improve website performance.
            </p>
          </div>

          {/* Advertising Cookies */}
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <label
                  htmlFor="consent-toggle-advertising"
                  className="font-display text-sm font-bold text-[#2F3432] sm:text-base"
                >
                  Advertising Cookies
                </label>
                <p className="mt-0.5 text-xs text-slate-500">
                  Example: Google AdSense
                </p>
              </div>
              <input
                id="consent-toggle-advertising"
                type="checkbox"
                checked={advertising}
                onChange={(e) => setAdvertising(e.target.checked)}
                className="h-5 w-5 shrink-0 cursor-pointer accent-[#149777]"
              />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
              These technologies support advertising, advertising measurement and personalised advertising.
            </p>
          </div>

          {/* Functional Cookies */}
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <label
                  htmlFor="consent-toggle-functional"
                  className="font-display text-sm font-bold text-[#2F3432] sm:text-base"
                >
                  Functional Cookies
                </label>
              </div>
              <input
                id="consent-toggle-functional"
                type="checkbox"
                checked={functional}
                onChange={(e) => setFunctional(e.target.checked)}
                className="h-5 w-5 shrink-0 cursor-pointer accent-[#149777]"
              />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
              These cookies remember optional user preferences and improve website functionality.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2 border-t border-slate-200 pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 hover:text-[#2F3432] hover:underline sm:text-sm"
          >
            Return to website
          </button>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onRejectOptional}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#2F3432] transition-colors hover:bg-slate-50"
            >
              Reject Optional
            </button>
            <button
              type="button"
              onClick={() =>
                onSavePreferences({
                  analytics,
                  advertising,
                  functional,
                })
              }
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#0074BA] bg-white px-4 py-2 text-sm font-semibold text-[#0074BA] transition-colors hover:bg-sky-50"
            >
              Save Preferences
            </button>
            <button
              type="button"
              onClick={onAcceptAll}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#149777] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#108266]"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CookieConsentBanner() {
  const {
    categories,
    bannerVisible,
    settingsOpen,
    acceptAll,
    rejectOptional,
    savePreferences,
    openSettings,
    closeSettings,
  } = useCookieConsent();

  return (
    <>
      {bannerVisible && (
        <section
          role="region"
          aria-label="Cookie consent"
          aria-live="polite"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white shadow-lg"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:py-5">
            <div className="min-w-0 max-w-3xl space-y-1.5">
              <h2 className="font-display text-base font-bold text-[#2F3432] sm:text-lg">
                We Value Your Privacy
              </h2>
              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                We use cookies and similar technologies to improve your experience, understand how visitors use our website, and support relevant advertising. You can choose which optional cookies to allow. Essential cookies are always active to ensure the website works properly.{' '}
                <Link
                  href="/cookie-policy/"
                  className="font-semibold text-[#0074BA] hover:underline"
                >
                  Read Cookie Policy
                </Link>
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0">
              <button
                type="button"
                onClick={rejectOptional}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#2F3432] transition-colors hover:bg-slate-50"
              >
                Reject Optional
              </button>
              <button
                type="button"
                onClick={openSettings}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0074BA] transition-colors hover:bg-slate-50"
              >
                Cookie Settings
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#149777] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#108266]"
              >
                Accept All
              </button>
            </div>
          </div>
        </section>
      )}

      {settingsOpen && (
        <CookieSettingsDialog
          initialCategories={categories}
          onAcceptAll={acceptAll}
          onRejectOptional={rejectOptional}
          onSavePreferences={savePreferences}
          onClose={closeSettings}
        />
      )}
    </>
  );
}
