'use client';

import { useCookieConsent } from './CookieConsentContext';

export function CookieSettingsButton({
  className = '',
  label = 'Cookie Settings',
}: {
  className?: string;
  label?: string;
}) {
  const { openSettings } = useCookieConsent();

  return (
    <button
      type="button"
      onClick={openSettings}
      className={
        className ||
        'inline-flex min-h-[38px] items-center text-xs text-slate-600 underline-offset-4 transition-colors hover:text-[#149777] hover:underline sm:min-h-[28px]'
      }
    >
      {label}
    </button>
  );
}
