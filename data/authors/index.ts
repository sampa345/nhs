import { BLOG_ARTICLES } from '@/data/articles';
import type { AuthorProfile, BlogArticle } from '@/types/seo';

export const DEFAULT_AUTHOR_SLUG = 'nhs-staff-calculator-editorial-team';

export const EDITORIAL_TEAM_AUTHOR: AuthorProfile = {
  name: 'NHS Staff Calculator Editorial Team',
  slug: DEFAULT_AUTHOR_SLUG,
  url: '/authors/nhs-staff-calculator-editorial-team/',
  type: 'Organization',
  description:
    'The NHS Staff Calculator Editorial Team creates informative resources and practical calculator guides to help UK NHS employees understand their pay, pensions, tax, salary calculations, and employment-related information.',
  fullDescription: [
    'The NHS Staff Calculator Editorial Team produces educational guides, worked payslip examples, and plain-English payroll explainers designed to accompany our UK NHS calculators for the 2026/2027 tax year.',
    'Because NHS pay and taxation differ across England, Wales, Scotland, and Northern Ireland, our editorial resources break down devolved Agenda for Change scales, London High Cost Area Supplements, Section 2 unsocial hours, Section 3 overtime, NHSBSA and SPPA pension brackets, Income Tax, Class 1 National Insurance, and statutory family leave rules.',
    'We clearly distinguish between editorial content production and independent professional review: our editorial team prepares structured informational guides based on published national frameworks, while regulated tax, pension, or individual ESR payroll queries should always be confirmed with your NHS Trust payroll department, HMRC, NHSBSA, SPPA, HSC Pension Service, or an FCA-regulated financial adviser.',
  ],
  logo: {
    url: '/android-chrome-512x512.png',
    displayUrl: '/images/brand/logo-192.webp',
    alt: 'NHS Staff Calculator Editorial Team logo',
    width: 512,
    height: 512,
  },
  focusAreas: [
    'NHS Pay and Salary',
    'NHS Pension',
    'NHS Tax and Take-Home Pay',
    'NHS Employment Benefits',
    'NHS Maternity Pay',
    'NHS Redundancy Pay',
  ],
  editorialStandards: [
    'Primary-source verification: every pay point, enhancement multiplier, pension tier, and tax threshold is checked against published UK government, HMRC, NHS Employers, NHSBSA, SPPA, and HSC Northern Ireland publications.',
    'UK nation separation: England, Wales, Scotland (including 36-hour weeks, STAC scales, SPPA pension tiers, and Scottish Income Tax), and Northern Ireland rules are documented separately.',
    'Transparent worked examples: articles show step-by-step formulas so NHS staff can cross-check estimates against their own payslips.',
    'Scheduled and circular-driven reviews: guides are reviewed at each UK tax year boundary (6 April) and when national NHS pay circulars are published.',
    'Editorial independence: NHS Staff Calculator is not affiliated with the NHS, and advertising never influences calculation methodology or editorial explanations.',
  ],
  independentReviewNote:
    'Editorial content on NHSStaffCalculators.co.uk is produced for general informational guidance only. It is separate from independent professional review and does not constitute regulated financial, pension, tax, or legal advice. Always verify personal entitlement decisions with your Trust payroll or pensions office, HMRC, or an FCA-regulated adviser.',
  officialSourcesNote:
    'Every guide written by the NHS Staff Calculator Editorial Team cites authoritative UK public-sector and statutory reference publications rather than unverified estimates.',
  officialSources: [
    {
      title: 'NHS Terms and Conditions of Service Handbook (Agenda for Change)',
      publisher: 'NHS Employers',
      url: 'https://www.nhsemployers.org/publications/tchandbook',
    },
    {
      title: 'Cost of Being in the Scheme (Member Contributions)',
      publisher: 'NHS Business Services Authority (NHSBSA)',
      url: 'https://www.nhsbsa.nhs.uk/member-hub/cost-being-scheme',
    },
    {
      title: 'SPPA NHS Pension Scheme Scotland',
      publisher: 'Scottish Public Pensions Agency (SPPA)',
      url: 'https://pensions.gov.scot/nhs',
    },
    {
      title: 'NHS Scotland Agenda for Change Pay Circulars',
      publisher: 'NHS Scotland Publications',
      url: 'https://www.publications.scot.nhs.uk/',
    },
    {
      title: 'Income Tax Rates and Personal Allowances',
      publisher: 'GOV.UK / HMRC',
      url: 'https://www.gov.uk/income-tax-rates',
    },
    {
      title: 'National Insurance Rates and Thresholds',
      publisher: 'GOV.UK / HMRC',
      url: 'https://www.gov.uk/national-insurance-rates-letters',
    },
  ],
  lastUpdated: '2026-12-02',
};

export const AUTHORS: AuthorProfile[] = [EDITORIAL_TEAM_AUTHOR];

export function getAuthorBySlug(slug: string): AuthorProfile | undefined {
  return AUTHORS.find((author) => author.slug === slug);
}

export function getAuthorForArticle(article: BlogArticle): AuthorProfile {
  if (article.authorSlug) {
    const matched = getAuthorBySlug(article.authorSlug);
    if (matched) return matched;
  }
  return EDITORIAL_TEAM_AUTHOR;
}

export function getArticlesByAuthorSlug(slug: string): BlogArticle[] {
  return BLOG_ARTICLES.filter((article) => getAuthorForArticle(article).slug === slug);
}
