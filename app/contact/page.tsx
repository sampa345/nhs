import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { ContactForm } from '@/components/shared/ContactForm';
import { DisclaimerBanner } from '@/components/shared/DisclaimerBanner';
import { ObfuscatedEmail } from '@/components/shared/ObfuscatedEmail';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  buildBreadcrumbNode,
  buildJsonLdGraph,
  buildPageMetadata,
  buildWebPageNode,
  canonicalUrl,
  SCHEMA_IDS,
} from '@/lib/seo/config';
import { GOVERNANCE_CONTENT_DATES } from '@/lib/seo/routes';
import { formatDisplayDate } from '@/lib/utils';

export const metadata = buildPageMetadata({
  title: 'Contact Us | NHS Staff Calculator',
  description:
    'Contact NHSStaffCalculators.co.uk with feedback on our 2026/2027 NHS calculators, dataset corrections, or accessibility suggestions.',
  path: '/contact/',
  absoluteTitle: true,
  image: {
    url: '/images/og/contact.webp',
    alt: 'Contact NHS Staff Calculator — Feedback & Dataset Corrections',
    width: 1200,
    height: 630,
  },
});

export default function ContactPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Contact', href: '/contact/' },
  ];

  const path = '/contact/';
  const pageUrl = canonicalUrl(path);
  const pageSchemaGraph = buildJsonLdGraph(
    buildWebPageNode({
      path,
      title: 'Contact Us | NHS Staff Calculator',
      description:
        'Contact NHSStaffCalculators.co.uk with feedback on our 2026/2027 NHS calculators, dataset corrections, or accessibility suggestions.',
      pageType: 'ContactPage',
      dateModified: GOVERNANCE_CONTENT_DATES[path],
      breadcrumbId: `${pageUrl}#breadcrumb`,
      mainEntityId: SCHEMA_IDS.organization,
      primaryImage: {
        url: '/images/og/contact.webp',
        alt: 'Contact NHS Staff Calculator — Feedback & Dataset Corrections',
        width: 1200,
        height: 630,
      },
    }),
    buildBreadcrumbNode(breadcrumbs, path)
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
      <JsonLd data={pageSchemaGraph} />
      <Breadcrumbs items={breadcrumbs} />

      <h1 className="font-display text-2xl font-bold tracking-tight text-[#2F3432] sm:text-3xl lg:text-4xl">
        Contact NHS Staff Calculator
      </h1>
      <p className="mt-2 text-xs text-slate-500">Last verified {formatDisplayDate(GOVERNANCE_CONTENT_DATES[path])}</p>
      <p className="mt-3 text-base leading-relaxed text-slate-600">
        Spotted a new NHS pay circular update, a regional variation, or an accessibility issue? Let us know using the form below or email{' '}
        <ObfuscatedEmail
          className="break-all font-semibold text-[#0074BA] hover:underline sm:break-normal"
          fallbackLabel="us directly"
        />
        .
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <ContactForm />
        </div>
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-600">
            <h2 className="font-display text-base font-bold text-[#2F3432]">
              Before You Message Us
            </h2>
            <p className="mt-2">
              Please do not send personal payslips, National Insurance numbers, or ESR employee records. Because we are an independent informational tool, we cannot resolve individual Trust payroll disputes or provide regulated tax/pension advice.
            </p>
          </div>
          <DisclaimerBanner compact />
        </div>
      </div>
    </div>
  );
}
