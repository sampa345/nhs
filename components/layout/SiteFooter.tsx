import Link from 'next/link';
import { FOOTER_COLUMNS } from '@/data/navigation/links';
import { SITE_CONFIG } from '@/lib/seo/config';
import { CookieSettingsButton } from '@/components/consent/CookieSettingsButton';
import { formatDisplayDate } from '@/lib/utils';

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-[#F3F4F6] text-slate-600">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-5">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h2 className="text-sm font-bold text-[#2F3432]">{col.heading}</h2>
              <ul className="mt-2.5 space-y-1 sm:mt-3 sm:space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-[38px] items-center text-sm text-slate-600 transition-colors hover:text-[#149777] sm:min-h-[28px]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-1">
            <h2 className="text-sm font-bold text-[#2F3432]">UK Payroll Dataset</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Configured for the {SITE_CONFIG.taxYearLabel} UK tax year across England, Wales, Scotland, and Northern Ireland.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              All calculations run locally in your browser. No personal or payslip data is stored. Last verified {formatDisplayDate(SITE_CONFIG.lastVerifiedDate)}.
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-xs leading-relaxed text-slate-600">
            {SITE_CONFIG.disclaimerText}
          </p>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-300 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>
              © {new Date().getFullYear()} NHSStaffCalculators.co.uk. Independent UK payroll &amp; employment reference tool.
            </p>
            <Link
              href="/cookie-policy/"
              className="inline-flex min-h-[38px] items-center text-xs text-slate-500 underline-offset-4 transition-colors hover:text-[#149777] hover:underline sm:min-h-[28px]"
            >
              Cookie Policy
            </Link>
            <CookieSettingsButton />
          </div>
          <Link
            href="/"
            className="font-display text-base font-bold tracking-tight text-[#2F3432]"
          >
            NHS Staff Calculator
          </Link>
        </div>
      </div>
    </footer>
  );
}
