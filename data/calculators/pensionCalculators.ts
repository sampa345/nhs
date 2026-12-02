import type { CalculatorDefinition } from '@/types/calculator';

export const PENSION_CALCULATORS: CalculatorDefinition[] = [
  {
    slug: 'nhs-pension-calculator',
    title: 'NHS Pension Calculator',
    shortTitle: 'NHS Pension Calculator',
    category: 'nhs-pension-calculators',
    iconName: 'ShieldCheck',
    metaTitle: 'NHS Pension Calculator UK – Estimate Your NHS Pension',
    metaDescription:
      'Use our UK NHS Pension Calculator for 2026/27 to estimate 2015 CARE retirement pension, member contributions & tax relief, plus 1995 & 2008 scheme guides.',
    shortDescription:
      'Estimate your 2026/27 member tier, employer funding, Net Pay tax relief, and 2015 CARE Scheme 1/54th annual retirement pension accrued.',
    intro:
      'Use our free NHS Pension Calculator to estimate your 2015 CARE retirement pension, 2026/27 contributions, and tax relief across the UK—and understand the 1995, 2008, and 2015 schemes.',
    isPopular: true,
    isFeatured: true,
    calculatorSectionHeading: 'Calculate Your NHS Pension',
    calculatorSectionDescription:
      'Enter your UK nation, actual annual pensionable salary, and planned years in the 2015 CARE Scheme in this NHS pension scheme calculator for 2026/27.',
    howToUseHeading: 'How to Use the NHS Pension Calculator',
    howToUse: [
      'Select your UK nation (England, Wales, Scotland, or Northern Ireland) so the NHS pension calculator UK engine loads the 2026/27 NHSBSA, SPPA, or HSC contribution tiers and employer funding rate.',
      'Enter your actual annual pensionable salary—combining pro-rata basic pay, London High Cost Area Supplement, and regular Section 2 unsocial hours enhancements.',
      'Set your projected years in the 2015 CARE Scheme (from 1 to 50 years) to view your estimated annual pension earned, monthly contribution, Net Pay tax relief, and multi-year base CARE pension.',
    ],
    referenceTableHeading: '2026/27 NHS Pension Tiers and 2015 CARE Accrual Rates',
    referenceTableIntro: [
      'Understanding your NHS pension benefits starts with knowing how much you contribute from your salary and how much guaranteed pension you accrue each scheme year. For 2026/27, active members across the UK build benefits in the 2015 Career Average Revalued Earnings (CARE) Scheme at 1/54th of pensionable earnings per year.',
      'The table below outlines the 2026/27 NHSBSA England and Wales member contribution brackets alongside illustrative 1/54th annual CARE accrual:',
    ],
    referenceTable: {
      caption: '2026/27 NHSBSA Employee Contribution Tiers & 1/54th Accrual Examples (England & Wales)',
      headers: ['Tier', 'Actual Pensionable Pay', 'Member Rate', 'Sample CARE Accrual (1/54th)'],
      rows: [
        ['Tier 1', 'Up to £13,259', '5.2%', '£222/yr at £12,000 pay'],
        ['Tier 2', '£13,260 – £28,854', '6.5%', '£468/yr at £25,272 pay'],
        ['Tier 3', '£28,855 – £35,155', '8.3%', '£594/yr at £32,073 pay'],
        ['Tier 4', '£35,156 – £52,778', '9.8%', '£891/yr at £48,117 pay'],
        ['Tier 5', '£52,779 – £67,668', '10.7%', '£1,047/yr at £56,515 pay'],
        ['Tier 6', '£67,669 and above', '12.5%', '£1,389/yr at £75,000 pay'],
      ],
    },
    referenceTableLink: {
      label: 'Check exact tier boundaries and cliff-edge headroom in our NHS Pension Contribution Calculator',
      href: '/nhs-pension-contribution-calculator/',
    },
    takeHomeSectionHeading: 'Understanding Your NHS Pension Results',
    takeHomeParagraphs: [
      'The calculator outputs show your Annual CARE Pension Accrued (1/54th of your annual pensionable pay), your multi-year base CARE pension before annual CPI + 1.5% revaluation, your matched 2026/27 member contribution tier and monthly deduction, Income Tax saved under HMRC Net Pay Arrangement rules, your true net annual cost after tax relief, and the separate employer contribution rate (23.7% in England and Wales, 22.5% in Scotland, and 23.2% in Northern Ireland).',
      'This calculator provides an illustrative estimate based on the information entered. It is not an official NHS Pension Scheme quotation. Your actual pension benefits may differ depending on your membership history, pensionable pay, scheme rules, tax-free lump sum commutation choices, and individual circumstances. For an official estimate, consult NHS Pensions or your NHS pension record.',
    ],
    example: {
      scenarioTitle: 'Band 6 Top Point (£48,117) Contributing for 20 Years (England)',
      inputsSummary: ['Pensionable Pay: £48,117', 'Jurisdiction: England (9.8% tier)', 'Projected Years: 20'],
      outputsSummary: [
        { label: 'Annual Employee Contribution', value: '£4,715.47 (£392.96/mo)' },
        { label: 'True Net Cost After 20% Tax Relief', value: '£3,772.38 (£314.37/mo)' },
        { label: 'Annual Employer Contribution (23.7%)', value: '£11,403.73' },
        { label: 'Annual CARE Pension Earned (1/54th)', value: '£891.06 / yr' },
        { label: '20-Year Base CARE Pension (before revaluation)', value: '£17,821.11 / yr' },
      ],
      explanation:
        'Each year of £48,117 pensionable pay earns £891.06 of guaranteed annual retirement income under the 2015 CARE Scheme, before annual CPI + 1.5% active member revaluation.',
    },
    editorialSections: [
      {
        heading: 'Understanding the NHS Pension Scheme',
        paragraphs: [
          'The NHS Pension Scheme is an unfunded, statutory defined-benefit pension arrangement for UK healthcare staff—historically also referred to as the NHS Superannuation Scheme. Because benefits are backed by HM Treasury and linked to earnings and inflation rather than stock market returns, understanding how the three scheme sections work helps nurses, doctors, allied health professionals, and support staff plan their NHS retirement pension with confidence.',
          'From 1 April 2022, all active NHS Pension Scheme members moved into the 2015 Scheme for future pensionable service. However, pensionable service built up before 1 April 2022 in the legacy 1995 and 2008 Sections remains protected and forms part of your total benefits at retirement.',
        ],
        subsections: [
          {
            heading: '1995 NHS Pension Scheme',
            paragraphs: [
              'The 1995 Section closed to new entrants on 1 April 2008 and closed to further accrual on 31 March 2022. It is a final salary pension arrangement where benefits accrued up to that point are based on your best year of pensionable pay in the last three years before retirement (using whole-time equivalent pay for part-time staff, with reckonable service scaled pro-rata).',
              'Each year of reckonable membership in the 1995 Section builds 1/80th of final pensionable pay as an annual pension, plus an automatic tax-free lump sum equal to three times the annual 1995 pension. The Normal Pension Age for the 1995 Section is 60 (or 55 for members holding qualifying Special Class or Mental Health Officer status).',
            ],
          },
          {
            heading: '2008 NHS Pension Scheme',
            paragraphs: [
              'The 2008 Section covered most new NHS entrants between 1 April 2008 and 31 March 2015 (plus eligible members who opted to move under the Choice exercise), before closing to future accrual on 1 April 2022. Unlike the 1995 Section, it uses a 1/60th final salary accrual rate based on the average of the best three consecutive years of reckonable pay in the final ten years of membership.',
              'The 2008 Section has a Normal Pension Age of 65 and does not pay an automatic tax-free lump sum. Instead, members can choose at retirement to exchange part of their annual pension for tax-free cash at the standard rate of £12 lump sum for every £1 of annual pension surrendered, within HMRC limits.',
            ],
          },
          {
            heading: '2015 NHS Pension Scheme',
            paragraphs: [
              'Introduced on 1 April 2015 and now the sole scheme for ongoing service since 1 April 2022, the 2015 NHS Pension Scheme is a Career Average Revalued Earnings (CARE) scheme. Every scheme year (1 April to 31 March), you earn an annual pension equal to 1/54th of your actual pensionable earnings—which this NHS pension calculator 2015 estimator models directly.',
              'While you remain an active member, each year’s accrued 2015 CARE pot is revalued every April in line with Consumer Prices Index (CPI) inflation plus 1.5%. The Normal Pension Age in the 2015 Scheme matches your UK State Pension Age (or age 65 if higher), and there is no automatic lump sum unless you commute pension at £12 per £1 surrendered.',
            ],
          },
        ],
      },
      {
        heading: 'NHS Pension Calculator for 1995 and 2015 Schemes',
        paragraphs: [
          'Staff who joined the NHS before April 2015 often search for a 1995 NHS pension calculator or an NHS superannuation pension calculator alongside an NHS pension calculator 2015 tool because their retirement income comes from two separate pots: final salary benefits built up before April 2022 and CARE benefits building up from April 2022 onwards.',
          'Our interactive calculator above models your ongoing 2015 CARE Scheme 1/54th accrual and 2026/27 contribution tier, rather than legacy 1995 or 2008 final salary service—because final salary entitlements depend on protected membership dates, part-time service history, Added Years, and McCloud Public Service Pensions Remedy choices. To view your combined 1995, 2008, and 2015 figures, check your official Total Reward Statement (TRS) or Annual Benefit Statement via the NHSBSA Member Hub.',
        ],
        links: [
          {
            label: 'Read our 2026/27 NHS Pension Contributions & CARE Accrual Guide',
            href: '/blog/nhs-pension-contributions-explained/',
          },
        ],
      },
      {
        heading: 'NHS Pension Eligibility and Retirement Information',
        paragraphs: [
          'Most NHS employees aged 16 to 75 working for an eligible NHS Trust, GP practice, or employing authority are automatically enrolled into the 2015 NHS Pension Scheme, including part-time and bank workers who meet qualifying criteria. You need at least two years of qualifying membership to be entitled to deferred NHS pension benefits at retirement rather than a refund of contributions or transfer.',
          'You can normally claim your 2015 NHS Pension from age 55 (rising to age 57 from April 2028 under UK pension rules), though claiming before your Normal Pension Age usually applies actuarial early retirement reductions unless you hold an Early Retirement Reduction Buy Out (ERRBO) agreement or retire on qualifying ill-health grounds. Conversely, deferring retirement past Normal Pension Age increases benefits via late retirement factors.',
          'Because member contributions are taken from gross pay before Income Tax under Net Pay Arrangement rules, your NHS pension also interacts directly with your take-home salary and HMRC tax bands.',
        ],
        links: [
          { label: 'Estimate take-home pay with pension in our NHS Pay Calculator', href: '/nhs-pay-calculator/' },
          { label: 'Convert gross annual & hourly pay in our NHS Salary Calculator', href: '/nhs-salary-calculator/' },
          { label: 'Check UK Income Tax bands in our NHS Tax Calculator', href: '/nhs-tax-calculator/' },
        ],
      },
    ],
    howItWorksHeading: 'How Is Your NHS Pension Calculated?',
    howItWorks: [
      'This NHS pension scheme calculator matches your actual annual pensionable pay against the official 2026/27 NHSBSA (5.2%–12.5%), SPPA Circular 2026/03 (5.7%–12.7%), or HSC Northern Ireland tier brackets. Your matched percentage applies across your whole pensionable salary and is deducted before Income Tax under Net Pay Arrangement rules.',
      'For 2015 CARE retirement benefits, the calculator divides your annual pensionable earnings by 54 (the 1/54th accrual rate) to show how much guaranteed annual pension you earn each year, then multiplies by your chosen years of service to illustrate base pension built up in constant today’s money before CPI + 1.5% active revaluation.',
      'By contrast, legacy 1995 Section benefits (1/80th × years of reckonable membership × final pensionable pay, plus 3× automatic tax-free lump sum) and 2008 Section benefits (1/60th × years × reckonable pay) are calculated on final salary rather than career average earnings. Employer contributions (23.7% in England/Wales, 22.5% in Scotland, 23.2% in Northern Ireland) fund the wider statutory scheme rather than sitting in an individual cash pot.',
    ],
    payrollContext:
      'Under the 2015 NHS CARE Scheme, every year of pensionable earnings—including basic salary, London HCAS, and regular Section 2 unsocial hours up to full-time hours—builds 1/54th of that pay as a guaranteed annual pension in retirement.',
    assumptions: [
      'Models the 2015 CARE Scheme using the 1/54th annual accrual rate across active service.',
      'Multi-year projections are displayed in constant today’s money before CPI + 1.5% annual active revaluation.',
      'Net member cost assumes standard UK or Scottish Net Pay Income Tax relief based on your pensionable salary.',
    ],
    limitations: [
      'Does not calculate legacy 1995 or 2008 final salary pension segments, Added Years, McCloud remedy adjustments, or ERRBO contracts.',
      'Does not calculate HMRC Annual Allowance tapering, early retirement actuarial reductions, or tax-free lump-sum commutation.',
    ],
    conclusionSection: {
      heading: 'Reviewing Your Official NHS Pension Record',
      paragraphs: [
        'Using an NHS pension calculator is a practical first step for checking how your 2026/27 pay band, pension tier, and years of service contribute toward your retirement income. Whenever you need an official forecast that combines legacy 1995 or 2008 final salary service, McCloud remedy protections, and annual revaluation, log in to your NHSBSA Total Reward Statement, SPPA member portal, or HSC Pension Service record.',
      ],
      links: [
        { label: 'Compare pension tier cliffs in the NHS Pension Contribution Calculator', href: '/nhs-pension-contribution-calculator/' },
      ],
    },
    faqHeading: 'Frequently Asked Questions About NHS Pensions',
    faqs: [
      {
        question: 'How does an NHS Pension Calculator work?',
        answer:
          'Enter your UK nation, actual annual pensionable salary, and planned years in the 2015 CARE Scheme. The calculator matches your 2026/27 member contribution tier, computes your Net Pay Income Tax relief, displays the employer funding rate, and estimates your 1/54th annual CARE pension accrued.',
      },
      {
        question: 'How is my NHS pension calculated?',
        answer:
          'In the current 2015 CARE Scheme, you earn an annual pension equal to 1/54th of your actual pensionable pay each scheme year (1 April to 31 March), revalued each April by CPI + 1.5% while active. Legacy 1995 and 2008 benefits earned before April 2022 are calculated separately using final salary formulas.',
      },
      {
        question: 'What is the difference between the 1995 and 2015 NHS Pension Schemes?',
        answer:
          'The 1995 Section is a closed final salary scheme accruing 1/80th per year plus a 3× automatic tax-free lump sum at a Normal Pension Age of 60 (or 55 with Special Class status). The 2015 Scheme is a Career Average (CARE) scheme accruing 1/54th of earnings each year, linked to State Pension Age, with optional lump-sum commutation instead of an automatic lump sum.',
      },
      {
        question: 'Can I calculate my 1995 NHS pension with this tool?',
        answer:
          'This tool models ongoing 2015 CARE Scheme accrual rather than acting as a standalone 1995 NHS pension calculator, because legacy 1995 calculations depend on historical part-time service, final pensionable pay rules, and McCloud protections. You can view your exact 1995 pension figures on your NHSBSA Total Reward Statement.',
      },
      {
        question: 'How does the NHS 2015 Pension Scheme work?',
        answer:
          'Every year from 1 April to 31 March, 1/54th of your pensionable earnings—including basic salary, London weighting, and regular unsocial hours up to full-time hours—is added to your pension pot and revalued annually by CPI + 1.5% while you remain an active member.',
      },
      {
        question: 'What is the NHS pension normal retirement age?',
        answer:
          'Normal Pension Age depends on the scheme section: age 60 in the 1995 Section (55 for qualifying Special Class/MHO members), age 65 in the 2008 Section, and your State Pension Age (or 65 if higher) in the 2015 Scheme.',
      },
      {
        question: 'Can I have benefits in both the 1995 and 2015 NHS Pension Schemes?',
        answer:
          'Yes. Many NHS staff who joined before 2015 hold protected final salary benefits in the 1995 (or 2008) Section for service up to 31 March 2022 alongside 2015 CARE Scheme benefits built up from 1 April 2022 onwards, with eligible members also covered by the McCloud remedy.',
      },
      {
        question: 'Can I take my NHS pension early?',
        answer:
          'Yes, members can normally claim benefits from the minimum pension age (currently 55, rising to 57 in April 2028), but taking your pension before your Normal Pension Age usually reduces the annual payment via actuarial early retirement factors.',
      },
      {
        question: 'What is NHS pensionable pay?',
        answer:
          'NHS pensionable pay includes your basic contracted salary, High Cost Area Supplements (HCAS), and regular Section 2 unsocial hours enhancements up to full-time hours (37.5h in England/Wales/NI or 36h in Scotland). Section 3 paid overtime above full-time hours is not pensionable.',
      },
      {
        question: 'Where can I obtain an official NHS pension estimate?',
        answer:
          'Official personalised estimates are published on your Annual Benefit Statement or Total Reward Statement (TRS) via the NHSBSA Member Hub (England & Wales), SPPA online portal (Scotland), or HSC Pension Service (Northern Ireland).',
      },
    ],
    relatedCalculators: [
      'nhs-pension-contribution-calculator',
      'nhs-pay-calculator',
      'nhs-salary-calculator',
      'nhs-tax-calculator',
    ],
    relatedGuides: [
      'calculate-nhs-take-home-pay-after-tax-and-pension',
      'nhs-pension-contributions-explained',
      'how-to-calculate-nhs-take-home-pay-after-tax',
      'nhs-pay-bands-explained',
    ],
    officialSources: [
      {
        title: 'NHS Pensions – Official Scheme Information',
        publisher: 'NHSBSA',
        url: 'https://www.nhsbsa.nhs.uk/nhs-pensions',
        description: 'Official NHSBSA guidance covering the 1995, 2008, and 2015 NHS Pension Schemes.',
      },
      {
        title: 'NHS Pension Scheme Member Hub & Total Reward Statements',
        publisher: 'NHSBSA',
        url: 'https://www.nhsbsa.nhs.uk/member-hub',
        description: 'Access 2026/27 contribution tiers, scheme guides, and your personal NHS pension record.',
      },
      {
        title: 'Check Your State Pension Age',
        publisher: 'GOV.UK',
        url: 'https://www.gov.uk/state-pension-age',
        description: 'Check your official UK State Pension Age linked to the 2015 NHS CARE Scheme.',
      },
      {
        title: 'NHS Scotland Pension Scheme (SPPA)',
        publisher: 'Scottish Public Pensions Agency',
        url: 'https://pensions.gov.scot/nhs',
        description: 'Official NHS Scotland 2015 CARE Scheme and SPPA Circular 2026/03 member tiers.',
      },
    ],
    lastUpdated: '2026-12-02',
  },
  {
    slug: 'nhs-pension-contribution-calculator',
    title: 'NHS Pension Contribution Calculator (2026/2027)',
    shortTitle: 'NHS Pension Contribution Calculator',
    category: 'nhs-pension-calculators',
    iconName: 'Percent',
    metaTitle: 'NHS Pension Contribution Calculator | NHS Staff Calculator',
    metaDescription:
      'Check your exact 2026/27 NHSBSA or SPPA pension contribution percentage, monthly deduction, and headroom before crossing into the next salary tier.',
    shortDescription:
      'Find your exact 2026/27 pension tier percentage, monthly deduction, and how close you are to the next contribution bracket.',
    intro:
      'Check which 2026/2027 NHS Pension contribution tier applies to your actual pensionable pay and how much headroom remains before the next tier threshold.',
    howToUse: [
      'Select your UK nation (England/Wales NHSBSA, Scotland SPPA, or Northern Ireland HSC) to load the right 2026/27 contribution brackets.',
      'Enter your actual annual pro-rata basic salary along with any pensionable London HCAS and annual unsocial hours enhancements.',
      'Review your matched percentage, monthly and annual deduction, and the exact pound distance remaining before hitting the next tier cliff.',
    ],
    howItWorks: [
      'Totals your actual pensionable earnings (basic pay plus HCAS and regular Section 2 unsocial enhancements, rather than whole-time equivalent) and locates the matching 2026/27 contribution bracket.',
      'Unlike Income Tax brackets which tax only the slice above a threshold, NHS Pension contribution rates are whole-salary tiers: crossing a tier boundary by even £1 increases the percentage applied to your entire pensionable pay.',
      'The calculator also computes the remaining headroom in pounds to the next tier ceiling so you can spot cliff edges caused by increment steps, extra unsocial shifts, or salary sacrifice.',
    ],
    payrollContext:
      'Because NHS pension tiers apply across your entire pensionable pay once crossed, even £100 of extra unsocial hours or a step increment near a threshold (such as £35,155 or £52,778 in England) can lift your contribution rate by 0.9% to 1.8%.',
    example: {
      scenarioTitle: 'Band 5 Intermediate (£34,592) with £1,200 Unsocial Pay (England)',
      inputsSummary: ['Basic Pay: £34,592', 'Pensionable Unsocial Pay: £1,200', 'Total Pensionable: £35,792'],
      outputsSummary: [
        { label: 'Matched 2026/27 Tier', value: '9.8% (£35,156 – £52,778)' },
        { label: 'Monthly Deduction', value: '£292.30 / mo' },
        { label: 'Headroom to 10.7% Tier', value: '£16,986.00' },
      ],
      explanation:
        'Without unsocial hours (£34,592), this employee sits in the 8.3% tier; adding £1,200 of pensionable unsocial pay crosses £35,156 into the 9.8% tier.',
    },
    referenceTable: {
      caption: '2026/27 NHS Scotland (SPPA Circular 2026/03) vs England/Wales Tier Thresholds',
      headers: ['Scotland Pensionable Pay', 'SPPA Rate', 'England/Wales Pay', 'NHSBSA Rate'],
      rows: [
        ['Up to £13,330', '5.7%', 'Up to £13,259', '5.2%'],
        ['£13,331 – £27,940', '6.4%', '£13,260 – £28,854', '6.5%'],
        ['£27,941 – £33,062', '7.0%', '£28,855 – £35,155', '8.3%'],
        ['£33,063 – £41,482', '8.7%', '£35,156 – £52,778', '9.8%'],
        ['£41,483 – £43,502', '9.8%', '£52,779 – £67,668', '10.7%'],
        ['£43,503 – £52,879', '10.5%', '£67,669+', '12.5%'],
        ['£52,880 – £57,223', '11.2%', '—', '—'],
      ],
    },
    assumptions: [
      'Uses 2026/27 NHSBSA (England/Wales) and SPPA Circular 2026/03 (Scotland) member contribution tiers.',
      'Part-time staff are tiered on actual pensionable earnings, not whole-time equivalent (WTE) salary.',
    ],
    limitations: [
      'Mid-year tier reassessments for variable unsocial hours can vary slightly depending on local Trust ESR configuration.',
      'Does not project tax-free cash lump sums or 1995/2008 legacy scheme protections.',
    ],
    faqs: [
      {
        question: 'Can salary sacrifice keep me in a lower NHS pension tier?',
        answer:
          'Salary sacrifice (such as NHS Fleet lease cars or Cycle to Work) reduces pensionable pay, which can drop you below a tier boundary—but it also slightly reduces your 1/54th CARE pension accrual for that year.',
      },
      {
        question: 'Are part-time NHS staff assessed on full-time or actual pay for pension tiers?',
        answer:
          'Since April 2024, NHSBSA and SPPA assess all part-time staff on their actual annualised pensionable pay rather than whole-time equivalent salary, preventing lower-hour staff from paying higher-band contribution percentages.',
      },
      {
        question: 'What happens if an increment or unsocial pay pushes me over a pension cliff?',
        answer:
          'Crossing a tier boundary raises your deduction rate across all pensionable pay, not just the excess. Because pension contributions receive Income Tax relief, the net take-home impact is 20% to 40% smaller than the gross deduction jump.',
      },
    ],
    relatedCalculators: [
      'nhs-pension-calculator',
      'nhs-salary-sacrifice-calculator',
      'nhs-pay-calculator',
      'nhs-tax-calculator',
    ],
    relatedGuides: [
      'calculate-nhs-take-home-pay-after-tax-and-pension',
      'nhs-pension-contributions-explained',
      'how-to-calculate-nhs-take-home-pay-after-tax',
    ],
    officialSources: [
      {
        title: 'NHSBSA Member Contribution Tiers 2026/27',
        publisher: 'NHSBSA',
        url: 'https://www.nhsbsa.nhs.uk/member-hub/cost-being-scheme',
        description: 'Official 2026/27 tier boundaries effective 1 April 2026.',
      },
    ],
    lastUpdated: '2026-12-02',
  },
];
