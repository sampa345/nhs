import Link from 'next/link';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { CookieSettingsButton } from '@/components/consent/CookieSettingsButton';
import { ObfuscatedEmail } from '@/components/shared/ObfuscatedEmail';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  buildBreadcrumbNode,
  buildJsonLdGraph,
  buildPageMetadata,
  buildWebPageNode,
  canonicalUrl,
} from '@/lib/seo/config';
import { GOVERNANCE_CONTENT_DATES } from '@/lib/seo/routes';
import { formatDisplayDate } from '@/lib/utils';

export const metadata = buildPageMetadata({
  title: 'Cookie Policy | NHS Staff Calculator',
  description:
    'Learn how NHSStaffCalculators.co.uk uses essential storage, Google Analytics 4, Google AdSense, Consent Mode v2, and how to manage or withdraw consent.',
  path: '/cookie-policy/',
  absoluteTitle: true,
});

export default function CookiePolicyPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Cookie Policy', href: '/cookie-policy/' },
  ];

  const path = '/cookie-policy/';
  const pageUrl = canonicalUrl(path);
  const pageSchemaGraph = buildJsonLdGraph(
    buildWebPageNode({
      path,
      title: 'Cookie Policy | NHS Staff Calculator',
      description:
        'Learn how NHSStaffCalculators.co.uk uses essential storage, Google Analytics 4, Google AdSense, Consent Mode v2, and how to manage or withdraw consent.',
      pageType: 'WebPage',
      dateModified: GOVERNANCE_CONTENT_DATES[path],
      breadcrumbId: `${pageUrl}#breadcrumb`,
    }),
    buildBreadcrumbNode(breadcrumbs, path)
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
      <JsonLd data={pageSchemaGraph} />
      <Breadcrumbs items={breadcrumbs} />

      <h1 className="font-display text-2xl font-bold tracking-tight text-[#2F3432] sm:text-3xl lg:text-4xl">
        Cookie Policy
      </h1>
      <p className="mt-2 text-xs text-slate-500">
        Last verified {formatDisplayDate(GOVERNANCE_CONTENT_DATES[path])}
      </p>

      <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-700 sm:p-8 sm:text-base">
        <section>
          <h2 className="font-display text-lg font-bold text-[#2F3432]">
            1. What Cookies &amp; Similar Technologies Are
          </h2>
          <p className="mt-2">
            Cookies are small text files placed on your device when you visit a website. Websites also use similar browser technologies—such as local storage—to remember essential settings, security states, or your privacy preferences. All NHS pay, pension, shift, and tax calculations on NHSStaffCalculators.co.uk run locally inside your browser without transmitting your salary figures to our servers.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-[#2F3432]">
            2. Why We Use Cookies
          </h2>
          <p className="mt-2">
            We use essential storage to keep the website secure and remember your consent preferences, and—only when enabled and where valid consent has been obtained—optional analytics and advertising technologies to understand overall site usage and support free access to our calculators and guides.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-[#2F3432]">
            3. Categories of Cookies &amp; Technologies
          </h2>
          <div className="mt-3 space-y-4">
            <div>
              <h3 className="font-display text-base font-bold text-[#2F3432]">
                Strictly Necessary Cookies &amp; Storage (Always Active)
              </h3>
              <p className="mt-1">
                Required for essential website functionality, security, and remembering your cookie consent choices so we do not repeatedly ask for your preferences on every page load. These cannot be disabled through the consent settings panel.
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#2F3432]">
                Analytics Technologies (Google Analytics 4)
              </h3>
              <p className="mt-1">
                When Google Analytics 4 (GA4) is configured and you consent to Analytics cookies, GA4 helps us measure aggregate page visits, device compatibility, and calculator performance. Under our consent implementation, analytics storage defaults to denied and GA4 is not activated unless you opt in.
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#2F3432]">
                Advertising Technologies (Google AdSense)
              </h3>
              <p className="mt-1">
                When Google AdSense is enabled, advertising cookies and signals may be used for ad delivery, frequency capping, measurement, and—only where valid consent is granted under UK GDPR, PECR, and the IAB Transparency and Consent Framework (TCF)—personalised advertising. If you reject optional advertising cookies, personalised advertising is disabled and Google&apos;s supported non-personalised or limited-ad behaviour applies where eligible.
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#2F3432]">
                Functional Cookies
              </h3>
              <p className="mt-1">
                Optional preferences that enhance convenience features on the site. Functional storage defaults to denied until consent is granted.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-[#2F3432]">
            4. How Consent &amp; Google Consent Mode v2 Work
          </h2>
          <p className="mt-2">
            Before any optional tags load, NHSStaffCalculators.co.uk sets Google Consent Mode v2 signals (including <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">analytics_storage</code>, <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">ad_storage</code>, <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">ad_user_data</code>, <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">ad_personalization</code>, <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">functionality_storage</code>, and <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">personalization_storage</code>) to denied by default for visitors in the UK, EEA, Switzerland, and elsewhere. Your explicit choice updates those signals accordingly. When Google AdSense is active, consent for advertising traffic in the UK, EEA, and Switzerland is managed through a Google-certified, IAB TCF-compatible Consent Management Platform (such as Google Privacy &amp; Messaging).
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-[#2F3432]">
            5. Third-Party Services &amp; Cookie Inventory Verification
          </h2>
          <p className="mt-2">
            Exact third-party cookie names, identifiers, and retention periods set by Google Analytics 4, Google AdSense, and any active certified CMP depend on the live measurement and publisher configuration in use at the time and should be verified directly via your browser developer tools and Google&apos;s published documentation once those services are active on the production domain.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-[#2F3432]">
            6. How to Change or Withdraw Consent
          </h2>
          <p className="mt-2">
            You can review, change, or withdraw your consent at any time using the Cookie Settings link in the website footer or the button below. You can also manage or clear cookies in your browser settings. Withdrawing consent prevents further optional analytics or personalised advertising tracking and clears first-party analytics cookies where applicable.
          </p>
          <div className="mt-4">
            <CookieSettingsButton
              label="Open Cookie Settings"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#0074BA] bg-white px-4 py-2 text-sm font-semibold text-[#0074BA] transition-colors hover:bg-sky-50"
            />
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-[#2F3432]">
            7. Privacy Policy &amp; Contact Information
          </h2>
          <p className="mt-2">
            For wider information on how we handle personal contact enquiries and UK GDPR rights, please read our{' '}
            <Link href="/privacy-policy/" className="font-semibold text-[#0074BA] hover:underline">
              Privacy Policy
            </Link>
            . If you have questions about this Cookie Policy, email{' '}
            <ObfuscatedEmail fallbackLabel="us via our Contact page" />{' '}
            or visit our{' '}
            <Link href="/contact/" className="font-semibold text-[#0074BA] hover:underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
