import type { CalculatorDefinition, CalculatorSlug, CategoryDefinition } from '@/types/calculator';
import { canonicalUrl } from './constants';
import {
  buildBreadcrumbNode,
  buildDatasetNode,
  buildFaqNode,
  buildHowToNode,
  buildJsonLdGraph,
  buildWebApplicationNode,
  buildWebPageNode,
  type SchemaAboutTerm,
} from './schema';

export interface CalculatorSchemaProfile {
  applicationCategory: 'FinanceApplication' | 'UtilitiesApplication';
  applicationSubCategory: string;
  aboutTerm: SchemaAboutTerm;
  featureList: string[];
  keywords: string[];
}

export const CALCULATOR_SCHEMA_PROFILES: Record<CalculatorSlug, CalculatorSchemaProfile> = {
  'nhs-pay-calculator': {
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'NHS Take-Home Pay & Net Salary Calculator',
    aboutTerm: {
      name: 'NHS Agenda for Change Take-Home Pay (2026/2027)',
      description:
        'Net pay estimation combining 2026/27 AfC pay scales, London HCAS, Net Pay NHS Pension deductions, UK/Scottish Income Tax, Class 1 NI, and Student Loans.',
    },
    featureList: [
      '2026/27 England, Wales, Scotland (36h), and Northern Ireland pay scales',
      'Inner, Outer, and Fringe London High Cost Area Supplements (HCAS)',
      'Net Pay Arrangement NHSBSA & SPPA pension tax relief',
      'UK & 6-band Scottish Income Tax, Class 1 NI, and Student Loan deductions',
      'Monthly, four-weekly, weekly, and annual payslip breakdown',
    ],
    keywords: [
      'NHS pay calculator 2026/2027',
      'NHS take home pay calculator',
      'NHS net salary UK',
      'Agenda for Change take home pay',
    ],
  },
  'nhs-salary-calculator': {
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'NHS Gross Salary & Hourly Rate Converter',
    aboutTerm: {
      name: 'NHS Gross Annual, Monthly & Hourly Salary Conversion',
      description:
        'Whole-time equivalent and pro-rata gross pay breakdown across annual, monthly, weekly, and hourly rates for 37.5h and 36h NHS weeks.',
    },
    featureList: [
      'Convert NHS Band & increment salaries across annual, monthly, weekly, and hourly pay',
      'Full-time and part-time WTE pro-rata scaling for 37.5h (rUK) and 36.0h (Scotland)',
      'London High Cost Area Supplement (HCAS) addition and min/max cap checks',
      'Direct hourly rate derivation using 52.1429 weeks per year',
    ],
    keywords: [
      'NHS salary calculator',
      'NHS hourly rate calculator',
      'NHS pro rata salary UK',
      'NHS WTE pay converter',
    ],
  },
  'nhs-band-calculator': {
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'NHS Pay Band & Increment Comparison Tool',
    aboutTerm: {
      name: 'NHS Agenda for Change Bands 2–9 Pay Progression',
      description:
        'Side-by-side comparison of Agenda for Change pay bands, increment steps, promotion uplifts, and UK nation differences.',
    },
    featureList: [
      'Compare NHS Bands 2 to 9 across Entry, Intermediate, and Top pay points',
      'Nation-by-nation salary lookup for England, Wales, Scotland, and Northern Ireland',
      'Promotion pay jump and percentage increase modelling',
      'Full-time and pro-rata salary comparison with London HCAS',
    ],
    keywords: [
      'NHS band calculator',
      'NHS pay bands 2026/2027',
      'Agenda for Change pay scale',
      'NHS increment points',
    ],
  },
  'nhs-pay-rise-calculator': {
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'NHS Pay Award & Backdated Arrears Estimator',
    aboutTerm: {
      name: 'NHS Consolidated Pay Award & Back Pay Arrears',
      description:
        'Calculates gross and net pay gains from NHS pay awards, backdated arrears months, and potential NHS Pension tier boundary changes.',
    },
    featureList: [
      'Forward pay rise and reverse existing-award salary calculation modes',
      'Net monthly and annual gain after pension, Income Tax, NI, and Student Loan',
      'Multi-month backdated pay arrears gross and net estimator',
      'Automatic NHS Pension tier boundary jump warning',
    ],
    keywords: [
      'NHS pay rise calculator',
      'NHS back pay arrears calculator',
      'NHS 3.3% pay award 2026/27',
      'NHS pay rise after tax',
    ],
  },
  'nhs-pension-calculator': {
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'NHS 2015 CARE Pension & Retirement Estimator',
    aboutTerm: {
      name: 'NHS 2015 Career Average Revalued Earnings (CARE) Pension Scheme',
      description:
        'Models 1/54th annual retirement pension accrual, multi-year base CARE pension, Net Pay tax relief, and employer contributions.',
    },
    featureList: [
      '1/54th annual 2015 CARE Scheme pension accrual calculation',
      'Multi-year projected base CARE retirement pension before CPI + 1.5% revaluation',
      'Matched 2026/27 NHSBSA, SPPA, and HSC employee & employer contribution rates',
      'True net pension cost after HMRC Net Pay Income Tax relief',
    ],
    keywords: [
      'NHS pension calculator',
      'NHS 2015 CARE scheme calculator',
      'NHS retirement pension 1/54th',
      'NHS pension tax relief',
    ],
  },
  'nhs-pension-contribution-calculator': {
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'NHS Pension Tier & Cliff-Edge Boundary Calculator',
    aboutTerm: {
      name: 'NHSBSA & SPPA Employee Pension Contribution Tiers (2026/2027)',
      description:
        'Determines exact 2026/27 NHS Pension member percentage tiers on actual annualised pensionable pay and checks cliff-edge headroom.',
    },
    featureList: [
      '2026/27 NHSBSA (5.2%–12.5%), SPPA (5.7%–12.7%), and HSC tier lookup',
      'Part-time tier assessment on actual pensionable pay rather than WTE',
      'Headroom to next pension tier boundary and cliff-edge cost analysis',
      'Net monthly cost after Income Tax savings',
    ],
    keywords: [
      'NHS pension contribution calculator',
      'NHS pension tiers 2026/2027',
      'NHSBSA pension brackets',
      'SPPA pension contribution rates',
    ],
  },
  'nhs-overtime-calculator': {
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'NHS Section 3 Overtime & Bank WTR Pay Calculator',
    aboutTerm: {
      name: 'Agenda for Change Section 3 Overtime Payments',
      description:
        'Computes 1.5x standard and 2.0x public holiday overtime pay, part-time 1.0x plain-time thresholds, and Band 8b–9 TOIL eligibility.',
    },
    featureList: [
      'Section 3 multipliers: 1.5x standard overtime and 2.0x public holiday overtime',
      'Part-time extra hours allocation at 1.0x plain time up to 37.5h (or 36h Scotland)',
      'Automatic TOIL eligibility check for Bands 8b, 8c, 8d, and 9',
      'Optional 12.07% Working Time Regulations (WTR) rolled-up holiday toggle',
    ],
    keywords: [
      'NHS overtime calculator',
      'NHS Section 3 overtime rates',
      'NHS 1.5x 2.0x overtime pay',
      'NHS part-time overtime rules',
    ],
  },
  'nhs-unsocial-hours-calculator': {
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'NHS Section 2 Unsocial Hours Roster Calculator',
    aboutTerm: {
      name: 'Agenda for Change Section 2 Unsocial Hours Enhancements',
      description:
        'Calculates monthly shift enhancements for weekday nights, Saturdays, Sundays, and Bank Holidays by AfC band and blended hourly rate.',
    },
    featureList: [
      'Band-specific Section 2 uplifts (Band 2 +41%/+83%, Band 3 +35%/+69%, Bands 4–9 +30%/+60%)',
      'Combined monthly roster inputs for days, nights, Saturdays, Sundays, and Bank Holidays',
      'Blended effective hourly rate and annualised pensionable enhancement total',
      'Basic hourly base excluding London HCAS per AfC Section 2 rules',
    ],
    keywords: [
      'NHS unsocial hours calculator',
      'NHS Section 2 shift pay',
      'NHS night shift weekend enhancement',
      'NHS blended hourly rate',
    ],
  },
  'nhs-bank-holiday-pay-calculator': {
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'NHS Bank Holiday Shift & Overtime Pay Calculator',
    aboutTerm: {
      name: 'NHS General Public & Bank Holiday Pay Enhancements',
      description:
        'Models Bank Holiday shift pay under Section 2 rostered enhancements (+60%/+69%/+83%) vs Section 3 2.0x overtime plus TOIL hours.',
    },
    featureList: [
      'Compare Section 2 rostered Bank Holiday pay vs Section 3 2.0x overtime',
      'Band-specific public holiday enhancement rates (+83% Band 2, +69% Band 3, +60% Bands 4–9)',
      'Time Off in Lieu (TOIL) hours preservation for rostered public holiday shifts',
      'Supports 37.5h (England/Wales/NI) and 36.0h (Scotland) hourly denominators',
    ],
    keywords: [
      'NHS bank holiday pay calculator',
      'NHS public holiday shift rate',
      'NHS bank holiday TOIL rules',
      'NHS double time bank holiday',
    ],
  },
  'nhs-annual-leave-calculator': {
    applicationCategory: 'UtilitiesApplication',
    applicationSubCategory: 'NHS Section 13 Annual Leave & Shift Hours Calculator',
    aboutTerm: {
      name: 'Agenda for Change Section 13 Annual Leave & Bank Holiday Entitlement',
      description:
        'Converts length-of-service NHS leave tiers (27, 29, 33 days plus public holidays) into pro-rata hours and 11.5h/12h shift equivalents.',
    },
    featureList: [
      'Section 13 service tiers: 0–4 years (27d), 5–9 years (29d), 10+ years (33d) plus public holidays',
      'England/Wales/NI (37.5h / 7.5h day) and NHS Scotland (36.0h / 7.2h day) rules',
      '8, 9, or 10 public holiday selector for Northern Ireland HSC and Scottish Health Boards',
      'Part-time WTE, mid-year months worked, and 11.5h / 12h clinical shift equivalents',
    ],
    keywords: [
      'NHS annual leave calculator',
      'NHS holiday entitlement hours',
      'NHS Scotland 36 hour annual leave',
      'NHS part-time annual leave calculator',
    ],
  },
  'nhs-sick-pay-calculator': {
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'NHS Section 14 Occupational Sick Pay Calculator',
    aboutTerm: {
      name: 'Agenda for Change Section 14 Occupational Sickness Allowance',
      description:
        'Calculates full-pay and half-pay NHS sick pay durations by continuous NHS service year plus monthly and weekly gross sick pay amounts.',
    },
    featureList: [
      'Section 14 tiered full-pay and half-pay schedule from Year 1 through Year 5+',
      'Monthly and weekly gross pay during full-pay and half-pay periods',
      'Statutory Sick Pay (SSP) top-up context during half-pay months',
      'Estimated remaining entitlement after prior sickness months',
    ],
    keywords: [
      'NHS sick pay calculator',
      'NHS Section 14 sick pay',
      'NHS full pay half pay sick leave',
      'NHS occupational sick pay',
    ],
  },
  'nhs-maternity-pay-calculator': {
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'NHS Section 15 Occupational & Statutory Maternity Pay Calculator',
    aboutTerm: {
      name: 'NHS Occupational Maternity Pay (OMP) & Statutory Maternity Pay (SMP)',
      description:
        'Week-by-week 52-week NHS maternity pay schedule covering 8 weeks full pay, 18 weeks half pay + SMP, 13 weeks SMP, and 13 weeks unpaid.',
    },
    featureList: [
      '52-week NHS Section 15 maternity pay timeline (8w full, 18w half + SMP, 13w SMP, 13w unpaid)',
      '2026/27 Statutory Maternity Pay (£194.32/wk) cap and 90% AWE comparison',
      '12-month continuous NHS service and return-to-work OMP eligibility checks',
      'Total 39-week paid maternity income and weekly phase breakdown',
    ],
    keywords: [
      'NHS maternity pay calculator',
      'NHS OMP and SMP calculator',
      'NHS Section 15 maternity leave',
      'NHS maternity pay 2026/2027',
    ],
  },
  'nhs-paternity-pay-calculator': {
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'NHS Section 15 Paternity & Co-Parent Leave Pay Calculator',
    aboutTerm: {
      name: 'NHS Occupational Paternity Pay & Statutory Paternity Pay (SPP)',
      description:
        'Estimates 1-week or 2-week NHS paternity pay comparing Section 15 full occupational pay against 2026/27 Statutory Paternity Pay (£194.32/wk).',
    },
    featureList: [
      '1-week and 2-week paternity leave pay calculation',
      'NHS Occupational full-pay vs 2026/27 Statutory Paternity Pay (£194.32/wk) comparison',
      '12-month continuous NHS service and 26-week SPP eligibility checks',
      'Gross difference and percentage of normal weekly pay retained',
    ],
    keywords: [
      'NHS paternity pay calculator',
      'NHS paternity leave full pay',
      'NHS SPP 2026/2027',
      'NHS co-parent leave pay',
    ],
  },
  'nhs-redundancy-pay-calculator': {
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'NHS Section 16 Contractual Redundancy Pay Calculator',
    aboutTerm: {
      name: 'Agenda for Change Section 16 NHS Redundancy Pay & £30k Tax Exemption',
      description:
        'Calculates contractual NHS redundancy lump sums at 1 month pay per complete year of service (capped at 24 months) and £30,000 HMRC tax-free limits.',
    },
    featureList: [
      'Section 16 contractual formula: 1 month actual pay per complete year of reckonable service',
      'Automatic 24-month service cap and 2-year minimum qualifying service check',
      'HMRC £30,000 tax-free redundancy exemption vs taxable excess split',
      'Optional minimum £23,000 floor / £80,000 ceiling threshold guidance',
    ],
    keywords: [
      'NHS redundancy pay calculator',
      'NHS Section 16 redundancy',
      'NHS 24 months redundancy cap',
      'NHS redundancy £30000 tax free',
    ],
  },
  'nhs-tax-calculator': {
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'NHS UK & Scottish Income Tax Band Calculator',
    aboutTerm: {
      name: '2026/2027 UK & Scottish Income Tax on NHS Earnings',
      description:
        'Slices NHS taxable pay across England/Wales/NI (20%/40%/45%) or Scotland (19%–48%) bands after Net Pay pension relief and £100k+ PA taper.',
    },
    featureList: [
      'England/Wales/NI 3-band and Scotland 6-band 2026/27 Income Tax schedules',
      'Net Pay Arrangement NHS Pension deduction before taxable income calculation',
      'Custom HMRC tax code support (1257L, BR, D0, S-codes, K-codes)',
      '£100,000+ Personal Allowance taper (£1 lost per £2) and band-by-band table',
    ],
    keywords: [
      'NHS tax calculator',
      'NHS income tax 2026/2027',
      'Scottish NHS income tax bands',
      'NHS tax code 1257L calculator',
    ],
  },
  'nhs-national-insurance-calculator': {
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'NHS Class 1 National Insurance Calculator',
    aboutTerm: {
      name: '2026/2027 Class 1 Employee National Insurance (Category A)',
      description:
        'Calculates 8% main rate (£12,570–£50,270) and 2% upper rate (above £50,270) Class 1 NI on NHS earnings, including salary sacrifice NI savings.',
    },
    featureList: [
      '2026/27 Class 1 Category A Primary Threshold (£12,570) and Upper Earnings Limit (£50,270)',
      'Annual, monthly, and weekly NI breakdown across 0%, 8%, and 2% slices',
      'Salary sacrifice National Insurance saving isolation',
      'Effective NI rate across total gross NHS pay',
    ],
    keywords: [
      'NHS National Insurance calculator',
      'NHS NI rates 2026/2027',
      'Class 1 employee NI 8% 2%',
      'NHS salary sacrifice NI saving',
    ],
  },
  'nhs-salary-sacrifice-calculator': {
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'NHS Fleet Car, Cycle to Work & Childcare Sacrifice Calculator',
    aboutTerm: {
      name: 'NHS Salary Sacrifice Net Cost & Pension Impact',
      description:
        'Models net monthly cost of NHS Fleet lease cars or Cycle to Work after Income Tax, Class 1 NI, Student Loan, and NHS Pension tier savings.',
    },
    featureList: [
      'True net cost after Income Tax, 8%/2% Class 1 NI, and Student Loan savings',
      'NHS Pension contribution tier drop detection and 1/54th CARE accrual impact warning',
      'Supports England/Wales/NI and Scottish Income Tax bands',
      'National Minimum Wage / National Living Wage floor compliance check',
    ],
    keywords: [
      'NHS salary sacrifice calculator',
      'NHS Fleet Solutions tax saving',
      'NHS Cycle to Work net cost',
      'NHS salary sacrifice pension impact',
    ],
  },
  'nhs-student-loan-calculator': {
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'NHS Student & Postgraduate Loan Repayment Calculator',
    aboutTerm: {
      name: '2026/2027 Student Loan Plans 1, 2, 4, 5 & Postgraduate Loan',
      description:
        'Calculates annual and monthly Student Loan deductions on gross NHS earnings across all UK repayment plans including combined Undergraduate + Postgraduate loans.',
    },
    featureList: [
      '2026/27 UK thresholds for Plan 1, Plan 2 (£29,385), Plan 4 (£33,795), and Plan 5 (£25,000)',
      'Concurrent 6% Postgraduate Loan calculation above £21,000',
      'Assesses repayments on gross NIable NHS pay (pension deductions do not lower repayments)',
      'Annual and monthly deduction breakdown by loan plan',
    ],
    keywords: [
      'NHS student loan calculator',
      'Student loan plan 2 2026/27 NHS',
      'NHS postgraduate loan deduction',
      'Student loan plan 5 threshold',
    ],
  },
};

export function getCalculatorSchemaProfile(slug: CalculatorSlug): CalculatorSchemaProfile {
  return CALCULATOR_SCHEMA_PROFILES[slug];
}

export function buildCalculatorPageSchemaGraph(
  calc: CalculatorDefinition,
  category?: CategoryDefinition
) {
  const path = `/${calc.slug}/`;
  const pageUrl = canonicalUrl(path);
  const profile = getCalculatorSchemaProfile(calc.slug);

  const ogImage = {
    url: `/images/og/${calc.slug}.webp`,
    alt: `${calc.title} (2026/2027) — NHS Staff Calculator`,
    width: 1200,
    height: 630,
  };

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    ...(category ? [{ label: category.title, href: `/${category.slug}/` }] : []),
    { label: calc.shortTitle, href: path },
  ];

  const citations = calc.officialSources.map((src) => ({
    title: src.title,
    publisher: src.publisher,
    url: src.url,
  }));

  const webPageNode = buildWebPageNode({
    path,
    title: calc.metaTitle,
    description: calc.metaDescription,
    pageType: 'WebPage',
    dateModified: calc.lastUpdated,
    breadcrumbId: `${pageUrl}#breadcrumb`,
    mainEntityId: `${pageUrl}#webapp`,
    aboutTerm: profile.aboutTerm,
    primaryImage: ogImage,
    relatedLinks: [
      ...calc.relatedCalculators.map((rel) => canonicalUrl(`/${rel}/`)),
      ...calc.relatedGuides.map((guide) => canonicalUrl(`/blog/${guide}/`)),
    ],
    citations,
  });

  const breadcrumbNode = buildBreadcrumbNode(breadcrumbs, path);

  const webAppNode = buildWebApplicationNode({
    path,
    name: calc.title,
    description: calc.metaDescription,
    dateModified: calc.lastUpdated,
    applicationCategory: profile.applicationCategory,
    applicationSubCategory: profile.applicationSubCategory,
    imageUrl: ogImage.url,
    featureList: profile.featureList,
    keywords: profile.keywords,
    aboutTerm: profile.aboutTerm,
    citations,
  });

  const howToNode = buildHowToNode({
    path,
    name: calc.howToUseHeading ?? `How to Use the ${calc.shortTitle}`,
    description: calc.shortDescription,
    steps: calc.howToUse,
    toolName: calc.shortTitle,
    imageUrl: ogImage.url,
  });

  const nodes = [webPageNode, breadcrumbNode, webAppNode, howToNode];
  if (calc.referenceTable) {
    nodes.push(
      buildDatasetNode({
        path,
        name: calc.referenceTable.caption,
        description: `${calc.referenceTable.caption}. Official 2026/2027 UK NHS reference dataset covering ${calc.referenceTable.headers.join(', ')} used by the ${calc.shortTitle}.`,
        dateModified: calc.lastUpdated,
        variableMeasured: calc.referenceTable.headers,
        citations,
      })
    );
  }
  if (calc.faqs.length > 0) {
    nodes.push(buildFaqNode(calc.faqs, path));
  }

  return buildJsonLdGraph(...nodes);
}
