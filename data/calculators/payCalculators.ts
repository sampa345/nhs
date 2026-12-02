import type { CalculatorDefinition } from '@/types/calculator';

export const PAY_CALCULATORS: CalculatorDefinition[] = [
  {
    slug: 'nhs-pay-calculator',
    title: 'NHS Pay Calculator 2026/2027',
    shortTitle: 'NHS Pay Calculator',
    category: 'nhs-pay-calculators',
    iconName: 'Calculator',
    metaTitle: 'NHS Pay Calculator 2026/27 – Estimate NHS Take Home Pay',
    metaDescription:
      'Use our NHS Pay Calculator 2026/2027 to estimate your NHS take-home pay. Explore NHS salaries, pension deductions, Income Tax and National Insurance.',
    shortDescription:
      'All-in-one 2026/2027 NHS salary and net take-home pay calculator supporting AfC bands, London HCAS, pension tiers, tax codes, and UK nations.',
    intro:
      'Use our free NHS Pay Calculator to estimate gross salary and monthly take-home pay across the UK—built as an accurate pay calculator NHS staff can rely on for 2026/2027 tax, NI, and pension.',
    isPopular: true,
    isFeatured: true,
    calculatorSectionHeading: 'Calculate Your NHS Take Home Pay',
    calculatorSectionDescription:
      'Select your UK nation, Agenda for Change pay band or custom salary, contracted hours, and deductions below using our 2026/27 NHS take home pay calculator.',
    howToUseHeading: 'How to Use the NHS Pay Calculator',
    howToUse: [
      'Choose your UK nation (England, Wales, Scotland, or Northern Ireland) so this NHS pay calculator 2026 tool loads the right Agenda for Change pay scales, full-time weekly hours (37.5h or 36h), pension tiers, and UK or Scottish tax bands.',
      'Select your Agenda for Change pay band and increment point—or tick custom annual salary if you are a doctor, dentist, or Very Senior Manager—then choose any applicable London HCAS zone.',
      'Enter your contracted weekly hours, monthly unsocial hours pay, monthly salary sacrifice, HMRC tax code, pay frequency, NHS Pension enrolment, Student Loan plan, or optional back pay arrears.',
    ],
    referenceTableHeading: 'NHS Pay Bands and Salary Information',
    referenceTableIntro: [
      'Most non-medical NHS staff—including nurses, midwives, healthcare assistants, paramedics, allied health professionals, and administrative teams—are paid under the Agenda for Change (AfC) framework across Bands 2 to 9 (Band 1 is closed to new starters). Salaries depend on your pay band, increment step (Entry, Intermediate, or Top), contracted hours, and High Cost Area Supplement (HCAS) zone.',
      'Because NHS pay is devolved, rates differ across England, Wales, Scotland (which operates a 36-hour standard working week and STAC pay scales), and Northern Ireland. The table below shows 2026/27 England Agenda for Change basic annual salaries before overtime, unsocial hours, or London weighting:',
    ],
    referenceTable: {
      caption: 'NHS Pay Scales 2026/27 — England Agenda for Change Bands 2–9 (37.5h/wk, Outside London)',
      headers: ['Pay Band', 'Entry Point', 'Intermediate Point', 'Top Point'],
      rows: [
        ['Band 2', '£25,272', '—', '£25,272'],
        ['Band 3', '£25,760', '—', '£27,476'],
        ['Band 4', '£28,392', '—', '£31,157'],
        ['Band 5', '£32,073', '£34,592', '£39,043'],
        ['Band 6', '£39,959', '£42,170', '£48,117'],
        ['Band 7', '£49,387', '£51,930', '£56,515'],
        ['Band 8a', '£57,528', '£60,417', '£64,750'],
        ['Band 8b', '£66,582', '£70,896', '£77,368'],
        ['Band 8c', '£79,504', '£84,346', '£91,609'],
        ['Band 8d', '£94,356', '£100,140', '£108,814'],
        ['Band 9', '£112,782', '£119,578', '£129,783'],
      ],
    },
    referenceTableLink: {
      label: 'Compare Bands 2–9 side by side and model promotions with our NHS Band Calculator',
      href: '/nhs-band-calculator/',
    },
    takeHomeSectionHeading: 'NHS Take Home Pay Calculator: Understanding Your NHS Salary',
    takeHomeParagraphs: [
      'Your headline annual NHS salary is only your starting gross pay. When using an NHS take home pay calculator, net pay is the money remaining after statutory and scheme deductions—principally NHS Pension contributions, UK or Scottish Income Tax, Employee Class 1 National Insurance, any Student Loan or Postgraduate Loan repayments, and optional salary sacrifice arrangements.',
      'As a take home pay calculator NHS employees rely on for budgeting across full-time and part-time rosters, this page also accounts for pro-rata hours, London HCAS allowances, and regular Section 2 unsocial hours supplements so your monthly net estimate closely reflects an ESR payslip.',
    ],
    example: {
      scenarioTitle: 'Band 5 Nurse (England Entry Point, Outside London)',
      inputsSummary: [
        'Jurisdiction: England (37.5h/week)',
        'Pay Point: Band 5 Entry (£32,073)',
        'NHS Pension: Opted In (8.3% tier)',
        'Tax Code: 1257L · Student Loan: Plan 2',
      ],
      outputsSummary: [
        { label: 'Total Gross Annual Pay', value: '£32,073.00' },
        { label: 'NHS Pension (8.3%)', value: '-£2,662.06 / yr' },
        { label: 'Income Tax (20% above £12,570)', value: '-£3,368.19 / yr' },
        { label: 'Employee National Insurance (8%)', value: '-£1,560.24 / yr' },
        { label: 'Student Loan (Plan 2, 9% above £29,385)', value: '-£241.92 / yr' },
        { label: 'Estimated Annual Net Pay', value: '£24,240.59 / yr' },
        { label: 'Estimated Monthly Net Pay', value: '£2,020.05 / mo' },
      ],
      explanation:
        'Under Net Pay Arrangement rules, the £2,662.06 pension contribution reduces taxable income from £32,073.00 to £29,410.94 before 20% Income Tax is calculated, while Class 1 NI (8%) and Plan 2 Student Loan (9%) are assessed on gross pay above £12,570 and £29,385 respectively.',
    },
    payRiseSection: {
      heading: 'NHS Pay Calculator (2026/2027)',
      paragraphs: [
        'This NHS pay calculator 2026/2027 edition separates the NHS pay year (1 April 2026 to 31 March 2027) from the UK tax year (6 April 2026 to 5 April 2027). England and Wales Agenda for Change scales incorporate the 3.3% consolidated uplift effective 1 April 2026, while Scotland uses 2026/27 STAC figures with a 36-hour full-time week and Northern Ireland models parity scales.',
        'Statutory deductions use verified 2026/27 HMRC Income Tax thresholds, Employee National Insurance rates, NHSBSA and SPPA pension brackets, and Student Loan thresholds. Where local Trust pay awards or backdated arrears apply, you can enter a custom salary or toggle the built-in back pay arrears estimator.',
      ],
    },
    editorialSections: [
      {
        heading: 'NHS Pension Contributions and Salary Deductions',
        paragraphs: [
          'If you are enrolled in the NHS Pension Scheme, your employee contribution rate depends on your actual annualised pensionable pay—including pro-rata basic salary, London HCAS, and regular Section 2 unsocial hours up to full-time hours, while paid Section 3 overtime above full-time hours is excluded.',
          'For 2026/27, NHSBSA member tiers in England and Wales run from 5.2% to 12.5% (and SPPA tiers in Scotland run from 5.7% to 12.7%). Because NHS pension contributions use a Net Pay Arrangement, they are deducted before Income Tax—saving you 20% tax as a basic-rate taxpayer or 40% to 48% as a higher earner—though they do not reduce National Insurance or Student Loan repayments. Salary sacrifice schemes such as NHS Fleet cars or Cycle to Work reduce gross pay before tax, NI, Student Loan, and pension calculations.',
        ],
        links: [
          { label: 'Project 2015 CARE benefits in the NHS Pension Calculator', href: '/nhs-pension-calculator/' },
          { label: 'Check tier boundaries in the NHS Pension Contribution Calculator', href: '/nhs-pension-contribution-calculator/' },
        ],
      },
      {
        heading: 'Income Tax and National Insurance',
        paragraphs: [
          'On a standard 1257L HMRC tax code in 2026/27, you receive a £12,570 tax-free Personal Allowance (tapered by £1 for every £2 earned above £100,000). Across England, Wales, and Northern Ireland, taxable pay above the Personal Allowance is charged at 20% Basic rate up to £50,270 total taxable income, 40% Higher rate from £50,271 to £125,140, and 45% Additional rate above £125,140. Scottish taxpayers pay Scottish Income Tax across six bands (19% Starter, 20% Basic, 21% Intermediate, 42% Higher, 45% Advanced, and 48% Top rate).',
          'Employee Class 1 National Insurance (Category A) applies at 8% on gross NIable pay between £12,570 and £50,270 per year, and 2% above £50,270. If your payslip shows a non-standard tax code such as BR, D0, or a K-code, enter it in the HMRC Tax Code field above to see how it alters your net pay.',
        ],
        links: [
          { label: 'Explore tax bands in detail with the NHS Tax Calculator', href: '/nhs-tax-calculator/' },
          { label: 'Inspect NI thresholds in the NHS National Insurance Calculator', href: '/nhs-national-insurance-calculator/' },
        ],
      },
      {
        heading: 'Understanding Your NHS Pay Calculator Results',
        paragraphs: [
          'Your results panel displays your Estimated Net Take-Home pay in your chosen pay frequency (monthly, four-weekly, weekly, or annual), your Total Gross Annual Pay, your effective net hourly rate, a line-by-line Annual & Monthly Payslip Breakdown (covering pro-rata basic salary, London HCAS, unsocial hours, salary sacrifice, NHS Pension, Income Tax, National Insurance, and Student Loans), and an Income Tax Band-by-Band Breakdown.',
          'This calculator provides an estimated indication of NHS take-home pay based on the information entered. Actual pay may vary depending on your NHS pay band, location, employment arrangements, tax code, pension contributions and other deductions. Always check your official payslip and relevant NHS or HMRC guidance.',
        ],
        links: [
          { label: 'Compare gross pay periods & pay rises in the NHS Salary Calculator', href: '/nhs-salary-calculator/' },
          { label: 'Estimate extra shift earnings in the NHS Overtime Calculator', href: '/nhs-overtime-calculator/' },
        ],
      },
    ],
    howItWorksHeading: 'How Does the NHS Pay Calculator Work?',
    howItWorks: [
      'First, the calculator scales your selected full-time Agenda for Change salary (or custom salary) by your contracted weekly hours relative to 37.5 hours in England, Wales, and Northern Ireland—or 36.0 hours in NHS Scotland—to determine pro-rata basic pay. Any London High Cost Area Supplement (Inner 20%, Outer 15%, or Fringe 5% within official 2026/27 min/max caps) and regular monthly unsocial hours pay are added to reach gross annual pay.',
      'Next, if salary sacrifice is entered, it is deducted from gross pay before assessing your 2026/27 NHS Pension tier on actual pensionable earnings. Under Net Pay Arrangement rules, your pension contribution is subtracted from taxable pay before applying HMRC or Scottish Income Tax bands, while Class 1 National Insurance and Student Loan repayments (Plan 1, 2, 4, 5, and Postgraduate Loan) are calculated on gross NIable pay.',
    ],
    payrollContext:
      'Because part-time NHS pension tiers are assessed on actual annualised pensionable pay rather than full-time equivalent salary, reducing contracted hours can lower both your pension percentage and effective tax rate simultaneously.',
    assumptions: [
      'Defaults to standard 1257L HMRC tax code and Category A Employee National Insurance unless another code is entered.',
      'Paid Section 3 overtime above full-time hours is excluded from pensionable pay, whereas regular Section 2 unsocial hours enhancements are pensionable.',
      'Salary sacrifice deductions (such as NHS Fleet cars or Cycle to Work) lower gross taxable, NIable, student loan, and pensionable pay together.',
    ],
    limitations: [
      'Does not automatically add Trust-specific Recruitment and Retention Premia (RRP) unless entered via Custom Salary.',
      'Resident doctors, SAS doctors, and consultants should switch to Custom Salary to enter their exact nodal point and clinical excellence awards.',
      'One-off back-pay or bonus months can cause temporary PAYE NI or Student Loan spikes that do not always refund automatically like cumulative Income Tax.',
    ],
    conclusionSection: {
      heading: 'Using Your Estimate to Plan Your NHS Finances',
      paragraphs: [
        'Whether you are starting a new Band 5 clinical post, comparing a Band 6 promotion, adjusting contracted hours, or checking how a 2026/27 pay award affects your monthly budget, this NHS pay calculator helps you see where every pound of gross pay goes. Re-run scenarios whenever your tax code, shift pattern, or pension tier changes, and confirm final figures against your Trust ESR payslip.',
      ],
      links: [
        { label: 'Read our 2026/2027 NHS Pay Bands Explained Guide', href: '/blog/nhs-pay-bands-explained/' },
      ],
    },
    faqHeading: 'Frequently Asked Questions',
    faqs: [
      {
        question: 'How does an NHS Pay Calculator work?',
        answer:
          'Choose your UK nation, Agenda for Change pay band or custom salary, contracted hours, London HCAS zone, and deductions. The calculator works out your pro-rata gross pay, matches your 2026/27 NHS Pension tier, applies Net Pay Income Tax relief, and deducts Class 1 National Insurance and Student Loans to estimate monthly and annual take-home pay.',
      },
      {
        question: 'How much is NHS take-home pay?',
        answer:
          'NHS take-home pay depends on your pay band, contracted hours, nation, pension tier, tax code, and Student Loan plan. For example, in England for 2026/27 (Outside London, active NHS Pension, 1257L code, no Student Loan), full-time Band 5 net pay ranges from roughly £2,040/month at Entry (£32,073 gross) to £2,381/month at Top (£39,043 gross).',
      },
      {
        question: 'How do I calculate my NHS salary after tax?',
        answer:
          'Start with your gross annual pay (basic salary plus any HCAS and unsocial hours), subtract salary sacrifice and your NHS Pension contribution first, apply Income Tax above your Personal Allowance (£12,570 on 1257L), and then deduct 8%/2% Class 1 National Insurance and any Student Loan repayments on gross NIable pay.',
      },
      {
        question: 'How much does an NHS Band 5 nurse take home?',
        answer:
          'In England for 2026/27, a full-time Band 5 Entry nurse (£32,073 gross, Outside London, opted into the 8.3% NHS Pension tier) takes home an estimated £2,040.21 per month without a Student Loan, or £2,020.05 per month with a Plan 2 Student Loan.',
      },
      {
        question: 'How much does an NHS Band 6 employee take home?',
        answer:
          'For 2026/27 in England (Outside London, active 9.8% NHS Pension tier, 1257L tax code, no Student Loan), full-time Band 6 net pay is estimated at around £2,429.78 per month at Entry (£39,959 gross) up to £2,865.96 per month at Top (£48,117 gross), before any unsocial hours enhancements.',
      },
      {
        question: 'What deductions are taken from NHS salaries?',
        answer:
          'Standard statutory and scheme deductions on an NHS payslip include NHS Pension contributions, PAYE Income Tax, Employee Class 1 National Insurance, and Student or Postgraduate Loan repayments where applicable, alongside optional items such as salary sacrifice.',
      },
      {
        question: 'How much pension do NHS employees pay?',
        answer:
          'In 2026/27, England and Wales NHSBSA member contribution tiers range from 5.2% to 12.5% based on actual pensionable pay, while NHS Scotland SPPA tiers range from 5.7% to 12.7%. Because contributions are taken before Income Tax, the net cost is reduced by your marginal tax rate.',
      },
      {
        question: 'Does NHS take-home pay include pension deductions?',
        answer:
          'Yes, by default the calculator includes NHS Pension Scheme deductions because most eligible staff are enrolled automatically. If you have opted out, untick the NHS Pension checkbox to view take-home pay without pension deductions.',
      },
      {
        question: 'Can I calculate NHS part-time pay?',
        answer:
          'Yes. Enter your contracted weekly hours (such as 22.5 or 30 hours) in the Contracted Weekly Hours field. The calculator scales both your basic salary and London HCAS proportionally and matches your NHS Pension tier on your actual pro-rata pensionable earnings.',
      },
      {
        question: 'Is this NHS Pay Calculator suitable for 2026/2027?',
        answer:
          'Yes. It combines the 2026/27 UK tax year rules (6 April 2026 to 5 April 2027) for Income Tax, National Insurance, and Student Loans with 2026/27 NHS Agenda for Change pay scales and NHSBSA/SPPA pension tiers across all four UK nations.',
      },
    ],
    relatedCalculators: [
      'nhs-salary-calculator',
      'nhs-band-calculator',
      'nhs-pension-calculator',
      'nhs-tax-calculator',
    ],
    relatedGuides: [
      'how-to-calculate-nhs-take-home-pay-after-tax',
      'calculate-nhs-take-home-pay-after-tax-and-pension',
      'nhs-pay-bands-explained',
      'nhs-pension-contributions-explained',
    ],
    officialSources: [
      {
        title: 'NHS Employers – 2026/27 Pay Scales',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/articles/pay-scales-202627',
        description: 'Official 2026/27 Agenda for Change pay scales reflecting the 3.3% uplift from 1 April 2026.',
      },
      {
        title: 'NHS Pensions – Official Member Information',
        publisher: 'NHSBSA',
        url: 'https://www.nhsbsa.nhs.uk/nhs-pensions',
        description: 'Official NHSBSA guidance on member contribution rates and scheme rules.',
      },
      {
        title: 'Income Tax Rates and Personal Allowances',
        publisher: 'GOV.UK / HMRC',
        url: 'https://www.gov.uk/income-tax-rates',
        description: 'Official UK Income Tax bands and Personal Allowance thresholds.',
      },
      {
        title: 'National Insurance Rates and Thresholds',
        publisher: 'GOV.UK / HMRC',
        url: 'https://www.gov.uk/national-insurance-rates-letters',
        description: 'Official Class 1 Employee National Insurance rates and thresholds.',
      },
      {
        title: 'Tax Codes Explained',
        publisher: 'GOV.UK / HMRC',
        url: 'https://www.gov.uk/tax-codes',
        description: 'Guidance on understanding and checking your HMRC PAYE tax code.',
      },
    ],
    lastUpdated: '2026-12-02',
  },
  {
    slug: 'nhs-salary-calculator',
    title: 'NHS Salary Calculator UK 2026/2027',
    shortTitle: 'NHS Salary Calculator',
    category: 'nhs-pay-calculators',
    iconName: 'TrendingUp',
    metaTitle: 'NHS Salary Calculator UK 2026/2027 | Calculate NHS Pay',
    metaDescription:
      'Use our NHS Salary Calculator UK for 2026/2027 to estimate NHS salaries by band, pay point and hours. Explore full-time and part-time gross pay.',
    shortDescription:
      'Convert gross UK NHS salaries across annual, monthly, weekly, and hourly periods by pay band, pay point, London HCAS, and uplift percentage.',
    intro:
      'Use our free NHS Salary Calculator to estimate 2026/2027 gross NHS pay by band, pay point, and UK nation—converting annual salaries into monthly, weekly, and hourly rates.',
    calculatorSectionHeading: 'Calculate Your NHS Salary',
    calculatorSectionDescription:
      'Select your UK nation, Agenda for Change pay band and point (or custom salary), London weighting, and uplift percentage in this NHS salary calculator UK tool.',
    howToUseHeading: 'How to Use the NHS Salary Calculator',
    howToUse: [
      'Choose your UK nation (England, Wales, Scotland, or Northern Ireland) so the calculator loads the relevant 2026/2027 pay scales and standard full-time weekly hours (37.5 hours in England, Wales, and Northern Ireland; 36.0 hours in Scotland).',
      'Select your Agenda for Change pay band and increment point (Bands 2 to 9), or tick Custom salary if you are a doctor, dentist, Very Senior Manager (VSM), or entering a part-time pro-rata figure.',
      'Select any eligible London High Cost Area Supplement (HCAS) zone and adjust the Pay Rise / Promotion Uplift percentage (defaulting to the 3.3% April 2026 award) to compare gross pay periods side by side.',
    ],
    referenceTableHeading: 'NHS Pay Bands and Salary Scales 2026/2027',
    referenceTableIntro: [
      'Most non-medical NHS staff—such as nurses, midwives, paramedics, healthcare assistants, allied health professionals, pharmacists, and administrative teams—are paid under the Agenda for Change (AfC) framework. Band 1 is closed to new entrants, while doctors, dentists, and some executive/Very Senior Managers (VSM) are covered by separate contracts.',
      'Effective from 1 April 2026, the 2026/2027 England Agenda for Change basic annual salary ranges and derived basic hourly rates (37.5h/week, excluding HCAS and shift enhancements) are shown below. Actual pay depends on your pay step, contract, hours, and location:',
    ],
    referenceTable: {
      caption: '2026/2027 England NHS Agenda for Change Salary Scales & Basic Hourly Rates (37.5h/wk)',
      headers: ['Pay Band', 'Entry Point', 'Entry Hourly', 'Top Point', 'Top Hourly'],
      rows: [
        ['Band 2', '£25,272', '£12.92/hr', '£25,272', '£12.92/hr'],
        ['Band 3', '£25,760', '£13.17/hr', '£27,476', '£14.05/hr'],
        ['Band 4', '£28,392', '£14.52/hr', '£31,157', '£15.93/hr'],
        ['Band 5', '£32,073', '£16.40/hr', '£39,043', '£19.97/hr'],
        ['Band 6', '£39,959', '£20.44/hr', '£48,117', '£24.61/hr'],
        ['Band 7', '£49,387', '£25.26/hr', '£56,515', '£28.90/hr'],
        ['Band 8a', '£57,528', '£29.42/hr', '£64,750', '£33.11/hr'],
        ['Band 8b', '£66,582', '£34.05/hr', '£77,368', '£39.57/hr'],
        ['Band 8c', '£79,504', '£40.66/hr', '£91,609', '£46.85/hr'],
        ['Band 8d', '£94,356', '£48.26/hr', '£108,814', '£55.65/hr'],
        ['Band 9', '£112,782', '£57.68/hr', '£129,783', '£66.37/hr'],
      ],
    },
    referenceTableLink: {
      label: 'Compare Band 2–9 pay points and promotion jumps in our NHS Band Calculator',
      href: '/nhs-band-calculator/',
    },
    takeHomeSectionHeading: 'Gross Salary vs Take-Home Pay',
    takeHomeParagraphs: [
      'This salary calculator NHS tool reports gross NHS pay—meaning your headline contractual earnings before any statutory or workplace deductions. It breaks down annual gross pay into monthly, four-weekly, weekly, daily, and basic hourly equivalents, plus an optional uplift comparison.',
      'Take-home pay is what arrives in your bank account after Income Tax, Employee Class 1 National Insurance, NHS Pension contributions, Student or Postgraduate Loan repayments, and any salary sacrifice schemes. Because this page focuses strictly on gross salary conversion rather than tax-code deductions, use our NHS Pay Calculator (Take-Home Pay Calculator) to model your estimated net payslip.',
    ],
    payRiseSection: {
      heading: 'How 2026/2027 Pay Uplifts & Promotions Affect Gross Salary',
      paragraphs: [
        'For the 2026/2027 pay year (1 April 2026 to 31 March 2027), England and Wales Agenda for Change pay scales incorporate a 3.3% consolidated pay uplift. Using the uplift percentage control in the calculator above, you can simulate that 3.3% increase, test a higher percentage for a band promotion, or compare job offers across pay steps.',
        'Because consolidated uplifts lift your basic hourly rate as well as annual salary, Section 2 unsocial hours enhancements, Section 3 overtime rates, and 1/54th 2015 CARE pension accrual increase in proportion.',
      ],
    },
    editorialSections: [
      {
        heading: 'NHS Pay Points and Salary Progression',
        paragraphs: [
          'Each Agenda for Change pay band contains structured pay points (Entry, Intermediate, and Top depending on the band). Two colleagues working in the same pay band can earn different annual salaries depending on which pay point they hold, their length of reckonable service in that band, whether they have met local appraisal progression criteria, and their contracted weekly hours or location.',
        ],
        subsections: [
          {
            heading: 'NHS Band 2 to Band 4 Salaries',
            paragraphs: [
              'Bands 2 to 4 cover healthcare assistants, clinical support workers, pharmacy assistants, medical secretaries, assistant practitioners, and nursing associates. For 2026/2027 in England (37.5h/week), Band 2 holds a single pay point at £25,272 (£12.92/hr), Band 3 spans £25,760 to £27,476 (£13.17–£14.05/hr), and Band 4 runs from £28,392 to £31,157 (£14.52–£15.93/hr).',
            ],
          },
          {
            heading: 'NHS Band 5 to Band 7 Salaries',
            paragraphs: [
              'Bands 5 to 7 encompass newly qualified and experienced registered nurses, midwives, paramedics, allied health professionals, specialist practitioners, and ward or service managers. In England for 2026/2027, Band 5 runs from £32,073 to £39,043 (£16.40–£19.97/hr), Band 6 runs from £39,959 to £48,117 (£20.44–£24.61/hr), and Band 7 spans £49,387 to £56,515 (£25.26–£28.90/hr).',
            ],
          },
          {
            heading: 'NHS Band 8a to Band 9 Salaries',
            paragraphs: [
              'Bands 8a to 9 cover matrons, principal pharmacists, clinical service managers, consultant AHPs, associate directors, and executive directors. England 2026/2027 ranges extend from £57,528–£64,750 at Band 8a up to £112,782–£129,783 at Band 9.',
            ],
          },
        ],
        links: [
          { label: 'Read our 2026/2027 NHS Pay Bands Explained Guide', href: '/blog/nhs-pay-bands-explained/' },
        ],
      },
      {
        heading: 'NHS Part-Time Salary Calculator',
        paragraphs: [
          'If you are looking for an NHS part time salary calculator, it helps to understand how pro-rata annual pay relates to full-time Agenda for Change scales and why part-time colleagues in the same pay point receive lower annual totals while keeping the same basic hourly rate.',
        ],
        subsections: [
          {
            heading: 'How NHS Part-Time Salary Is Calculated',
            paragraphs: [
              'NHS part-time annual pay is calculated pro rata using your contracted weekly hours divided by your nation’s standard full-time hours (37.5 hours in England, Wales, and Northern Ireland, or 36.0 hours in NHS Scotland): Part-time annual salary = Full-time equivalent annual salary × (Contracted weekly hours ÷ Full-time weekly hours).',
              'For example, on a full-time England Band 5 Entry salary of £32,073 working 30 hours per week instead of 37.5 hours: £32,073 × (30 ÷ 37.5) = £25,658.40 estimated annual gross salary (about £2,138.20/month or £492.08/week). This is an illustrative example—not a separate official pay point. Note that the gross converter widget above models full-time bands (37.5h/36h) or accepts a custom annual figure directly; to enter specific Contracted Weekly Hours with automatic pro-rata scaling and net take-home tax/pension deductions, use our NHS Pay Calculator.',
            ],
          },
          {
            heading: 'Full-Time Equivalent Salary',
            paragraphs: [
              'Full-Time Equivalent (FTE or Whole Time Equivalent, WTE) expresses a post’s salary as if it were full-time (1.00 WTE = 37.5 hours/week in England/Wales/NI or 36.0 hours/week in Scotland). Dividing your contracted hours by full-time hours gives your WTE fraction (for example, 30 ÷ 37.5 = 0.80 WTE), which determines pro-rata basic salary, pro-rata HCAS allowances, and pro-rata annual leave.',
            ],
          },
        ],
        links: [
          { label: 'Enter Contracted Weekly Hours for part-time & take-home pay in the NHS Pay Calculator', href: '/nhs-pay-calculator/' },
        ],
      },
      {
        heading: 'NHS High Cost Area Supplement (HCAS)',
        paragraphs: [
          'Eligible NHS staff working in qualifying Trusts in and around London in England receive a High Cost Area Supplement (HCAS) on top of basic pay. For 2026/2027, Inner London adds 20% of basic salary (subject to a £5,794 minimum and £8,746 maximum), Outer London adds 15% (£4,870 minimum, £6,137 maximum), and the London Fringe adds 5% (£1,346 minimum, £2,270 maximum).',
          'Not every Trust near London qualifies for HCAS, and eligibility depends on your employing Trust’s designated zone. While HCAS increases total annual and monthly gross salary and is pensionable, it is excluded from your basic hourly rate when calculating Section 2 unsocial hours or Section 3 overtime multipliers.',
        ],
      },
      {
        heading: 'NHS Salary Differences Across the UK',
        paragraphs: [
          'NHS pay scales are devolved and are not identical across England, Scotland, Wales, and Northern Ireland. The Band 2–9 scale table above reflects England Agenda for Change pay points (effective 1 April 2026 on a 37.5-hour week). NHS Scotland operates separate STAC pay points with a 36.0-hour standard working week (for example, Band 5 runs from £34,544 to £43,039 in 2026/2027), which the calculator loads automatically when Scotland is selected.',
          'When Wales or Northern Ireland is selected, this calculator models the 2026/2027 37.5-hour Agenda for Change reference framework (without England London HCAS), while noting that NHS Wales and HSC Northern Ireland implement local pay circulars and Real Living Wage adjustments independently—so always check your nation’s official circular or select Custom salary to match your exact payslip.',
        ],
        links: [
          { label: 'Estimate Income Tax bands in our NHS Tax Calculator', href: '/nhs-tax-calculator/' },
          { label: 'Project 2015 CARE benefits in the NHS Pension Calculator', href: '/nhs-pension-calculator/' },
          { label: 'Check member brackets in the NHS Pension Contribution Calculator', href: '/nhs-pension-contribution-calculator/' },
          { label: 'Plan parental leave in the NHS Maternity Pay Calculator', href: '/nhs-maternity-pay-calculator/' },
          { label: 'Check Section 14 absence pay in the NHS Sick Pay Calculator', href: '/nhs-sick-pay-calculator/' },
          { label: 'Estimate Section 16 payouts in the NHS Redundancy Pay Calculator', href: '/nhs-redundancy-pay-calculator/' },
        ],
      },
    ],
    howItWorksHeading: 'How the NHS Salary Calculator Works',
    howItWorks: [
      'The calculator retrieves the 2026/2027 Agenda for Change salary for your chosen UK nation and pay point (or uses your custom annual basic salary), then adds any eligible England London High Cost Area Supplement (applying the official min/max caps) to determine total annual gross salary.',
      'It divides total annual gross pay by 12 for monthly gross, 13 for four-weekly gross, 52.1429 (365 ÷ 7) for weekly gross, and 260.714 for daily gross. Your basic hourly rate is calculated strictly from basic annual salary (excluding HCAS) divided by standard annual hours: 1,955.36 hours in England, Wales, and Northern Ireland (37.5h × 52.1429) or 1,877.14 hours in NHS Scotland (36.0h × 52.1429).',
      'When you set an uplift percentage (defaulting to 3.3%), both your current baseline and uplifted annual, monthly, and hourly figures are calculated side by side to illustrate pay awards or promotions.',
    ],
    payrollContext:
      'Because NHS Scotland operates a 36.0-hour full-time week alongside separate STAC pay points compared with 37.5 hours in England, Wales, and Northern Ireland, checking both annual salary and hourly rate gives a much clearer UK comparison.',
    example: {
      scenarioTitle: 'Band 5 Top Point (£39,043) Comparing +3.3% Pay Rise Uplift',
      inputsSummary: ['Base Salary: £39,043', 'Jurisdiction: England (37.5h/week)', 'Comparison Uplift: +3.3%'],
      outputsSummary: [
        { label: 'Current Monthly Gross', value: '£3,253.58' },
        { label: 'Current Basic Hourly Rate', value: '£19.97 / hr' },
        { label: 'Uplifted Annual Gross (+3.3%)', value: '£40,331.42' },
        { label: 'Annual Gross Gain', value: '+£1,288.42' },
      ],
      explanation:
        'Illustrative gross example before Income Tax, Class 1 National Insurance, and NHS Pension deductions: a 3.3% uplift on £39,043 adds £107.37 per month (+£0.66/hr basic).',
    },
    assumptions: [
      'All outputs represent gross pay (effective from 1 April 2026 for 2026/2027 pay scales) before Income Tax, National Insurance, NHS Pension, or Student Loan deductions.',
      'NHS payroll calculations use 52.1429 weeks (365 ÷ 7) per year to derive weekly and basic hourly rates.',
      'Band selections reflect full-time Agenda for Change hours (37.5h in rUK; 36.0h in Scotland); use Custom salary or our NHS Pay Calculator for part-time weekly hours.',
    ],
    limitations: [
      'Does not calculate net take-home deductions—switch to the NHS Pay Calculator to model tax codes, NI, NHS Pension tiers, Student Loans, and part-time weekly hours.',
      'Does not automatically include variable Section 2 unsocial hours enhancements, Section 3 overtime, or local Recruitment and Retention Premia (RRP) unless entered via Custom salary.',
      'Wales and Northern Ireland use the 37.5h AfC parity reference rather than separate local circular tables; always confirm exact rates against your Trust payslip.',
    ],
    conclusionSection: {
      heading: 'Using Your NHS Salary Estimate',
      paragraphs: [
        'Whether you are checking a 2026/2027 Band 5 or Band 6 pay point, comparing England and Scotland hourly rates, or calculating a pro-rata part-time salary before applying for a post, this NHS Salary Calculator gives you an immediate gross benchmark. Once you know your gross figure, use our NHS Pay Calculator to estimate monthly take-home pay after tax and pension deductions, and confirm final pay details with your Trust HR or payroll department.',
      ],
      links: [
        { label: 'Calculate net take-home pay & part-time hours in our NHS Pay Calculator', href: '/nhs-pay-calculator/' },
        { label: 'Read our 2026/2027 NHS Pay Bands Explained Guide', href: '/blog/nhs-pay-bands-explained/' },
      ],
    },
    faqHeading: 'NHS Salary Calculator FAQs',
    faqs: [
      {
        question: 'What is the NHS Salary Calculator?',
        answer:
          'It is a free gross salary estimation tool for UK healthcare staff that converts 2026/2027 Agenda for Change pay points (or custom salaries) into annual, monthly, four-weekly, weekly, daily, and basic hourly gross rates, with optional London HCAS and pay rise comparisons.',
      },
      {
        question: 'How do I calculate my NHS salary?',
        answer:
          'Select your UK nation, choose your Agenda for Change band and step (or tick Custom salary), add any eligible London HCAS zone, and set an optional uplift percentage. The tool immediately breaks down gross pay across every pay period.',
      },
      {
        question: 'What are the NHS pay bands for 2026/2027?',
        answer:
          'In England for 2026/2027 (effective 1 April 2026), Agenda for Change basic full-time bands run from Band 2 (£25,272) up to Band 9 (£112,782–£129,783), including Band 5 (£32,073–£39,043), Band 6 (£39,959–£48,117), and Band 7 (£49,387–£56,515). Band 1 is closed to new starters.',
      },
      {
        question: 'How much does an NHS Band 5 employee earn?',
        answer:
          'For 2026/2027 in England (37.5h/week, Outside London), Band 5 basic full-time gross pay is £32,073 at Entry (£16.40/hr), £34,592 at Intermediate, and £39,043 at Top (£19.97/hr). In NHS Scotland (36h/week), Band 5 runs from £34,544 to £43,039.',
      },
      {
        question: 'How do I calculate my NHS part-time salary?',
        answer:
          'Multiply the full-time equivalent salary by your contracted weekly hours and divide by standard full-time hours (37.5 in England/Wales/NI, or 36.0 in Scotland). For example, 30 hours on £32,073 is £32,073 × (30 ÷ 37.5) = £25,658.40/year. Use our NHS Pay Calculator to input Contracted Weekly Hours directly.',
      },
      {
        question: 'Is NHS part-time salary calculated pro rata?',
        answer:
          'Yes. Basic salary, London HCAS allowances, and annual leave entitlements are all scaled pro rata based on your Whole Time Equivalent (WTE) ratio, while your basic hourly pay rate remains identical to a full-time colleague on the same pay point.',
      },
      {
        question: 'What is the difference between an NHS pay band and a pay point?',
        answer:
          'A pay band (Bands 2 to 9) reflects the job-evaluated level of responsibility for a role, whereas a pay point (Entry, Intermediate, or Top) is the specific salary step you occupy within that band based on your experience.',
      },
      {
        question: 'Do NHS employees receive annual pay progression?',
        answer:
          'Pay progression under Agenda for Change is not automatic every single year; instead, staff step from Entry to Intermediate and Top after completing set years of reckonable experience in the band (typically 2 to 5 years depending on band) and meeting appraisal requirements.',
      },
      {
        question: 'Does NHS salary include High Cost Area Supplement?',
        answer:
          'Basic AfC pay scales exclude HCAS. Eligible staff in qualifying London and Fringe NHS Trusts in England receive HCAS on top of basic pay (Inner London 20% £5,794–£8,746; Outer London 15% £4,870–£6,137; Fringe 5% £1,346–£2,270 in 2026/2027).',
      },
      {
        question: 'Are NHS salaries the same in England, Scotland, Wales and Northern Ireland?',
        answer:
          'No. NHS pay is devolved: Scotland sets separate STAC pay points with a 36.0-hour standard week, while England, Wales, and Northern Ireland operate 37.5-hour weeks under separate national government and DoH circulars.',
      },
      {
        question: 'What is the difference between gross salary and take-home pay?',
        answer:
          'Gross salary is your total pay before deductions, whereas take-home pay is what you receive after PAYE Income Tax, National Insurance, NHS Pension contributions, and any Student Loan or salary sacrifice deductions. Switch to our NHS Pay Calculator to estimate net take-home pay.',
      },
      {
        question: 'Is the NHS Salary Calculator an official NHS tool?',
        answer:
          'No. This website is an independent informational calculator built using published 2026/2027 NHS Employers, NHS Scotland, and GOV.UK figures—not an official NHS, NHS Employers, or HMRC service. Always verify final figures on your ESR payslip.',
      },
    ],
    relatedCalculators: [
      'nhs-pay-calculator',
      'nhs-band-calculator',
      'nhs-unsocial-hours-calculator',
      'nhs-tax-calculator',
    ],
    relatedGuides: [
      'how-to-calculate-nhs-take-home-pay-after-tax',
      'nhs-pay-bands-explained',
      'nhs-pension-contributions-explained',
    ],
    officialSources: [
      {
        title: 'NHS Employers – Pay Scales for 2026/27',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/articles/pay-scales-202627',
        description: 'Official 2026/27 England Agenda for Change annual and hourly pay scales effective 1 April 2026.',
      },
      {
        title: 'NHS Employers – NHS Terms and Conditions of Service Handbook',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/publications/tchandbook',
        description: 'Official rules on working hours, High Cost Area Supplements (HCAS), and AfC pay terms.',
      },
      {
        title: 'NHS Pay Progression Framework',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/articles/pay-progression',
        description: 'Official guidance on moving between Entry, Intermediate, and Top pay points.',
      },
      {
        title: 'NHS Scotland Agenda for Change Pay Circulars',
        publisher: 'NHS Scotland Publications',
        url: 'https://www.publications.scot.nhs.uk/',
        description: 'Official Scottish STAC pay scales and 36-hour working week circulars.',
      },
      {
        title: 'NHS Wales Pay Information',
        publisher: 'Welsh Government',
        url: 'https://www.gov.wales/nhs-wales-pay',
        description: 'Official Welsh Government guidance on NHS Wales Agenda for Change pay awards.',
      },
    ],
    lastUpdated: '2026-12-02',
  },
  {
    slug: 'nhs-band-calculator',
    title: 'NHS Band Calculator 2026/2027 – NHS Pay Bands & Points',
    shortTitle: 'NHS Band Calculator',
    category: 'nhs-pay-calculators',
    iconName: 'Layers',
    metaTitle: 'NHS Band Calculator 2026/2027 | NHS Pay Bands & Band 5/6',
    metaDescription:
      'Use our 2026/2027 NHS Band Calculator to compare NHS pay bands 2–9, Band 5 (£32,073–£39,043) & Band 6 (£39,959–£48,117) pay points, hourly rates & HCAS.',
    shortDescription:
      'Interactive NHS pay bands calculator comparing Band 2–9 Entry, Intermediate, and Top pay points, London HCAS tiers, and hourly rates side by side.',
    intro:
      'Use our free NHS Band Calculator to explore 2026/2027 NHS pay bands from Band 2 to Band 9—comparing pay points, Band 5 and Band 6 pay, London weighting, and promotion gains.',
    isPopular: true,
    calculatorSectionHeading: 'Calculate Your NHS Pay Band Salary',
    calculatorSectionDescription:
      'Select your UK nation, London HCAS zone, current band and pay step, and target band below in this NHS pay bands calculator.',
    howToUseHeading: 'How to Use the NHS Pay Band Calculator',
    howToUse: [
      'Choose your UK nation (England, Wales, Scotland, or Northern Ireland) and any applicable England High Cost Area Supplement (Outside London, Inner London, Outer London, or Fringe) in the NHS pay band calculator.',
      'Select your current NHS pay band (Bands 2 to 9) and pay step—or click one of the Band 5, Band 6, or Band 7 presets—to see annual gross pay, basic hourly pay, and an illustrative monthly net estimate across every step in that band.',
      'Select a Target Band and Target Step to compare the annual gross salary gain and indicative monthly net difference for a promotion or increment step.',
    ],
    referenceTableHeading: 'NHS Pay Bands and Salaries 2026/2027',
    referenceTableIntro: [
      'Effective from 1 April 2026, the England Agenda for Change pay structure spans Band 2 to Band 9 (Band 1 is closed to new entrants). Not every band contains an intermediate pay point, and devolved UK nations—Scotland, Wales, and Northern Ireland—operate separate pay circulars and arrangements.',
      'The official 2026/2027 England Agenda for Change annual pay points (37.5 hours/week, before London HCAS or shift enhancements) are shown below:',
    ],
    referenceTable: {
      caption: '2026/2027 England NHS Agenda for Change Annual Pay Bands (Effective 1 April 2026)',
      headers: ['Pay Band', 'Entry Point', 'Intermediate Point', 'Top Point'],
      rows: [
        ['Band 2', '£25,272', '—', '£25,272'],
        ['Band 3', '£25,760', '—', '£27,476'],
        ['Band 4', '£28,392', '—', '£31,157'],
        ['Band 5', '£32,073', '£34,592', '£39,043'],
        ['Band 6', '£39,959', '£42,170', '£48,117'],
        ['Band 7', '£49,387', '£51,932', '£56,515'],
        ['Band 8a', '£57,528', '£60,417', '£64,750'],
        ['Band 8b', '£66,582', '£70,896', '£77,368'],
        ['Band 8c', '£79,504', '£84,346', '£91,609'],
        ['Band 8d', '£94,356', '£100,140', '£108,814'],
        ['Band 9', '£112,782', '£119,583', '£129,783'],
      ],
    },
    referenceTableLink: {
      label: 'Calculate part-time pro-rata hours, Student Loans & net take-home pay in our NHS Pay Calculator',
      href: '/nhs-pay-calculator/',
    },
    takeHomeSectionHeading: 'How NHS Pay Bands Work',
    takeHomeParagraphs: [
      'NHS pay bands under Agenda for Change (AfC) group non-medical NHS posts—across clinical, allied health, scientific, estate, and administrative roles—into structured bands from Band 2 to Band 9 using the NHS Job Evaluation Scheme. Doctors, dentists, and Very Senior Managers (VSM) are paid under separate non-AfC contracts.',
      'Within each band, pay points (Entry, Intermediate where applicable, and Top) determine your exact basic salary. Two staff members in the same band often earn different annual salaries because they sit on different pay points, work different contracted weekly hours, or qualify for London High Cost Area Supplements (HCAS).',
    ],
    payRiseSection: {
      heading: 'NHS Pay Points and Progression for 2026/2027',
      paragraphs: [
        'Under the NHS Agenda for Change pay progression framework, salary increases inside a pay band are structured around fixed pay points—Entry, Intermediate (where present), and Top—and are never automatic based solely on length of service. To move up a step in 2026/2027, staff must complete the required years of service in the band and pass a progression gateway review covering annual appraisal, mandatory and statutory training compliance, and absence of live formal capability or disciplinary sanctions.',
        'Not every NHS pay band has the same number of pay points: Band 2 has a single pay point (£25,272 in England), Bands 3 and 4 have two points (Entry and Top only), while Bands 5 through 9 each have three pay points (Entry, Intermediate, and Top). Using this NHS pay band calculator, you can preview every step value across England and Scotland without guessing future increment dates.',
      ],
      table: {
        caption: '2026/2027 England NHS Pay Points & Minimum Progression Timelines (Bands 2–9)',
        headers: ['Pay Band', 'Pay Points', 'To Intermediate', 'To Top Point', 'Total Progression Span'],
        rows: [
          ['Band 2', '1 point (Single)', '—', 'Immediate (£25,272)', '£0'],
          ['Band 3', '2 points (Entry, Top)', '—', '2 years (£27,476)', '+£1,716'],
          ['Band 4', '2 points (Entry, Top)', '—', '3 years (£31,157)', '+£2,765'],
          ['Band 5', '3 points (Entry, Interm., Top)', '2 years (£34,592)', '4 years (£39,043)', '+£6,970'],
          ['Band 6', '3 points (Entry, Interm., Top)', '2 years (£42,170)', '5 years (£48,117)', '+£8,158'],
          ['Band 7', '3 points (Entry, Interm., Top)', '2 years (£51,932)', '5 years (£56,515)', '+£7,128'],
          ['Band 8a–8d', '3 points (Entry, Interm., Top)', '2 years', '5 years', '+£7,222 to +£14,458'],
          ['Band 9', '3 points (Entry, Interm., Top)', '2 years (£119,583)', '5 years (£129,783)', '+£17,001'],
        ],
      },
      subsections: [
        {
          heading: 'Band 5 Pay Points and Progression (2026/2027)',
          paragraphs: [
            'Band 5 offers the fastest three-point progression among registered clinical grades. In England for 2026/2027, newly qualified staff start on Band 5 Entry (£32,073), become eligible for the Intermediate point (£34,592, +£2,519) after 2 years, and can reach the Band 5 Top point (£39,043, +£4,451) after 4 years in the band—unlocking £6,970 in total progression.',
            'Because Band 5 staff often work nights, weekends, and bank holidays, check both basic step gains in our band 5 NHS pay calculator and shift uplifts before comparing job offers across NHS Trusts.',
          ],
        },
        {
          heading: 'Band 6 Pay Points and Progression (2026/2027)',
          paragraphs: [
            'Band 6 carries a longer 5-year progression timeline from Entry to Top. In England for 2026/2027, Band 6 starts at £39,959 (0–2 years), rises by £2,211 to £42,170 at the 2-year Intermediate point (2–5 years), and jumps by £5,947 to £48,117 at Top after 5+ years—creating an £8,158 progression span.',
            'Whether you are benchmarking a promotion in our band 6 NHS pay 2026 calculator or planning long-term Band 6 increments, remember that stepping from Band 5 Top (£39,043) to Band 6 Entry (£39,959) raises basic annual pay by £916 immediately while opening that larger Band 6 top ceiling.',
          ],
        },
        {
          heading: 'Promotion Rules & Scotland Pay Point Differences',
          paragraphs: [
            'When promoted to a higher band, NHS Terms and Conditions ensure your new starting salary sits at the Entry point of the higher band—or, if overlapping enhancements apply under local Trust protection policies, on a step that provides a pay increase above your previous basic salary—and your progression clock resets to your promotion date.',
            'In NHS Scotland (36.0-hour week), Band 5 (£34,544 / £36,911 / £43,039) and Band 6 (£43,231 / £45,135 / £52,679) also use three points, while senior Bands 8a to 9 operate a two-point structure rather than three.',
          ],
        },
      ],
      links: [
        { label: 'Read the full NHS Pay Bands & Progression Explained guide', href: '/blog/nhs-pay-bands-explained/' },
        { label: 'Compare take-home pay at each Band 5 or Band 6 step in the NHS Pay Calculator', href: '/nhs-pay-calculator/' },
      ],
    },
    editorialSections: [
      {
        heading: 'NHS Pay Band Breakdown (2026/2027 England Ranges)',
        paragraphs: [
          'The sub-sections below summarise 2026/2027 England Agenda for Change full-time ranges across every pay band group (effective 1 April 2026, before HCAS and deductions).',
        ],
        subsections: [
          {
            heading: 'NHS Band 2 to Band 4 Salaries',
            paragraphs: [
              'Band 2 has a single pay point of £25,272 (£12.92/hr basic). Band 3 spans £25,760 at Entry (£13.17/hr) to £27,476 at Top (£14.05/hr), while Band 4 runs from £28,392 at Entry (£14.52/hr) to £31,157 at Top (£15.93/hr). Neither Band 2, 3, nor 4 has an intermediate pay point.',
            ],
          },
          {
            heading: 'NHS Band 5 Salary 2026/2027',
            paragraphs: [
              'In England for 2026/2027, NHS Band 5 spans three pay points: £32,073 at Entry (£16.40/hr), £34,592 at Intermediate (£17.69/hr), and £39,043 at Top (£19.97/hr)—a £6,970 annual progression range.',
            ],
          },
          {
            heading: 'NHS Band 6 Salary 2026/2027',
            paragraphs: [
              'In England for 2026/2027, NHS Band 6 spans three pay points: £39,959 at Entry (£20.44/hr), £42,170 at Intermediate (£21.57/hr), and £48,117 at Top (£24.61/hr)—an £8,158 annual range.',
            ],
          },
          {
            heading: 'NHS Band 7 Salary',
            paragraphs: [
              'England Band 7 in 2026/2027 runs from £49,387 at Entry (£25.26/hr) to £51,932 at Intermediate (£26.56/hr) and £56,515 at Top (£28.90/hr). Note that moving past £50,270 enters the UK Higher Rate Income Tax band (40% in England/Wales/NI) and crossing £52,778 moves NHS Pension contributions from 9.8% to 10.7%.',
            ],
          },
          {
            heading: 'NHS Band 8 and Band 9 Salaries',
            paragraphs: [
              'Senior Bands 8a to 9 in England (2026/2027) run from £57,528–£64,750 (Band 8a), £66,582–£77,368 (Band 8b), £79,504–£91,609 (Band 8c), and £94,356–£108,814 (Band 8d) up to £112,782–£129,783 at Band 9.',
            ],
          },
        ],
        links: [
          { label: 'Read our 2026/2027 NHS Pay Bands Explained Guide', href: '/blog/nhs-pay-bands-explained/' },
        ],
      },
      {
        heading: 'NHS Band 5 Pay Calculator (2026/2027 Salary Guide)',
        paragraphs: [
          'Band 5 is the main entry grade for newly qualified registered clinicians across the NHS—including Registered Nurses, Midwives, Physiotherapists, Radiographers, Occupational Therapists, Operating Department Practitioners, and Paramedics. Using our band 5 NHS pay calculator above, you can inspect all three 2026/2027 England Agenda for Change pay points (effective 1 April 2026 on a 37.5-hour week) alongside derived monthly gross, basic hourly rates, and indicative monthly take-home pay.',
          'According to NHS Employers 2026/2027 pay scales, England Band 5 starts at £32,073 at Entry (0–2 years), rises by £2,519 to £34,592 at Intermediate (2–4 years), and reaches £39,043 at Top (4+ years)—a £6,970 progression span before London HCAS or unsocial hours.',
        ],
        table: {
          caption: '2026/2027 NHS Band 5 Pay Points Summary (England, 37.5 hrs/week, Outside London)',
          headers: ['Band 5 Pay Point', 'Experience', 'Annual Gross', 'Monthly Gross', 'Basic Hourly', 'Est. Net / Mo'],
          rows: [
            ['Entry Point', '0–2 years', '£32,073', '£2,672.75', '£16.40/hr', '£2,040.21'],
            ['Intermediate Point', '2–4 years', '£34,592', '£2,882.67', '£17.69/hr', '£2,177.41'],
            ['Top Point', '4+ years', '£39,043', '£3,253.58', '£19.97/hr', '£2,380.80'],
          ],
        },
        subsections: [
          {
            heading: 'Band 5 Progression, Pension Tiers & Take-Home Pay',
            paragraphs: [
              'In England, moving from Band 5 Entry (£32,073) to Intermediate (£34,592) keeps you inside the 8.3% NHS Pension tier (£31,148–£35,155). Reaching the Band 5 Top pay point (£39,043) crosses into the 9.8% pension bracket (£35,156–£52,778), while all three points remain below the £50,270 UK Higher Rate Income Tax threshold before London weighting or overtime.',
              'Progression between Band 5 pay points is subject to the NHS pay progression framework—requiring 2 years of service for Intermediate and 4 years for Top alongside satisfactory appraisals and mandatory training.',
            ],
          },
          {
            heading: 'Band 5 London HCAS, Unsocial Shifts & Scotland Rates',
            paragraphs: [
              'Qualifying NHS Trusts in England add High Cost Area Supplements (HCAS) to Band 5 basic salaries: Inner London (+20%) lifts Band 5 to £38,487.60 at Entry, £41,510.40 at Intermediate, and £46,851.60 at Top; Outer London (+15% with £4,870 floor) yields £36,943.00–£44,899.45; London Fringe (+5%) pays £33,676.65–£40,995.15.',
              'For shift workers, AfC Band 5 unsocial hours add +30% for nights/Saturdays and +60% for Sundays/Bank Holidays on basic hourly rates. In NHS Scotland (36.0-hour full-time week), 2026/2027 Band 5 pay points sit at £34,544 (Entry, £18.40/hr), £36,911 (Intermediate, £19.66/hr), and £43,039 (Top, £22.93/hr).',
            ],
          },
        ],
        links: [
          { label: 'Calculate Band 5 unsocial shifts & net payslips in the NHS Pay Calculator', href: '/nhs-pay-calculator/' },
          { label: 'Estimate night & weekend shift uplifts in the NHS Unsocial Hours Calculator', href: '/nhs-unsocial-hours-calculator/' },
        ],
      },
      {
        heading: 'NHS Band 6 Pay Calculator (2026/2027 Salary Guide)',
        paragraphs: [
          'Band 6 covers experienced specialist and supervisory posts—such as Senior Nurses, Deputy Charge Nurses, Specialist Practitioners, Experienced Midwives, Senior AHPs, and Health Visitors. Whether you use this page as a band 6 NHS pay 2026 calculator or band 6 NHS pay calculator for future career planning, the verified 2026/2027 England pay points run from £39,959 at Entry to £48,117 at Top.',
          'Under NHS Employers 2026/2027 pay scales (effective 1 April 2026, 37.5 hours/week), Band 6 offers an £8,158 annual span across three pay points: £39,959 at Entry (0–2 years), £42,170 at Intermediate (2–5 years, +£2,211), and £48,117 at Top (5+ years, +£5,947).',
        ],
        table: {
          caption: '2026/2027 NHS Band 6 Pay Points Summary (England, 37.5 hrs/week, Outside London)',
          headers: ['Band 6 Pay Point', 'Experience', 'Annual Gross', 'Monthly Gross', 'Basic Hourly', 'Est. Net / Mo'],
          rows: [
            ['Entry Point', '0–2 years', '£39,959', '£3,329.92', '£20.44/hr', '£2,429.78'],
            ['Intermediate Point', '2–5 years', '£42,170', '£3,514.17', '£21.57/hr', '£2,547.99'],
            ['Top Point', '5+ years', '£48,117', '£4,009.75', '£24.61/hr', '£2,865.96'],
          ],
        },
        subsections: [
          {
            heading: 'Band 5 Top to Band 6 Promotion & Progression Span',
            paragraphs: [
              'Moving from Band 5 Top (£39,043) to Band 6 Entry (£39,959) delivers an immediate £916/year gross increase (£76.33/month gross) while opening £8,158 of upward progression to the Band 6 Top point (£48,117). Compared with Band 5 Top, reaching Band 6 Top adds £9,074/year in basic gross pay.',
              'Outside London, all three Band 6 basic pay points sit in the 9.8% NHS Pension contribution tier (£35,156–£52,778) and below England’s £50,270 40% Higher Rate tax threshold—meaning pay increments convert predictably into monthly take-home pay before shift enhancements or student loan deductions.',
            ],
          },
          {
            heading: 'Band 6 London HCAS Caps, Scotland Scales & Part-Time Examples',
            paragraphs: [
              'In 2026/2027, London HCAS caps affect higher Band 6 points: Inner London (+20%, max £8,746) brings Band 6 to £47,950.80 at Entry, £50,604.00 at Intermediate, and £56,863.00 at Top (capped); Outer London (+15%, max £6,137) produces £45,952.85 at Entry and caps Intermediate (£48,307.00) and Top (£54,254.00); London Fringe (+5%, max £2,270) pays £41,956.95–£50,387.00. Note that receiving Inner or Outer London HCAS at Intermediate or Top can move total pay above £50,270 (40% tax) and £52,778 (10.7% pension tier).',
              'In NHS Scotland (36.0-hour week), Band 6 pay points are £43,231 (Entry, £23.03/hr), £45,135 (Intermediate, £24.04/hr), and £52,679 (Top, £28.06/hr). Part-time Band 6 salaries scale pro rata—for example, 30 hours/week on England Band 6 Entry pays £31,967.20/year (£2,663.93/month gross) at the same £20.44/hr basic rate.',
            ],
          },
        ],
        links: [
          { label: 'Model full gross pay uplifts in our NHS Salary Calculator', href: '/nhs-salary-calculator/' },
          { label: 'Check Band 6 pension tiers in the NHS Pension Contribution Calculator', href: '/nhs-pension-contribution-calculator/' },
        ],
      },
      {
        heading: 'NHS Part-Time Pay and Pro Rata Calculations',
        paragraphs: [
          'If you work part-time, your annual basic salary and HCAS are scaled pro rata from the Full-Time Equivalent (FTE / WTE) salary using your contracted weekly hours: Part-time annual salary = Full-time equivalent annual salary × (Contracted weekly hours ÷ Full-time weekly hours). Standard full-time hours are 37.5 hours/week in England, Wales, and Northern Ireland, or 36.0 hours/week in NHS Scotland.',
          'For example, on Band 6 Entry (£39,959 full-time in England) working 30 hours per week: £39,959 × (30 ÷ 37.5) = £31,967.20 annual gross pay (£2,663.93/month gross, keeping the same £20.44/hr basic rate). Note that the NHS Band Calculator widget above compares full-time scales (37.5h or 36.0h) rather than taking a custom hours input—use our NHS Pay Calculator whenever you want to enter Contracted Weekly Hours directly.',
        ],
        links: [
          { label: 'Calculate part-time pro-rata pay & deductions in the NHS Pay Calculator', href: '/nhs-pay-calculator/' },
        ],
      },
      {
        heading: 'NHS Hourly and Monthly Salary',
        paragraphs: [
          'For each band step, basic hourly pay is derived from full-time annual basic salary (excluding HCAS) divided by standard annual hours (1,955.36 hours in England/Wales/NI at 37.5h × 52.1429 weeks, or 1,877.14 hours in Scotland at 36h × 52.1429 weeks). Monthly gross pay equals annual gross divided by 12, though actual monthly payslips vary because gross pay is before deductions.',
          'Gross salary is pay before deductions, whereas take-home pay is what remains after PAYE Income Tax, Class 1 National Insurance, NHS Pension contributions, Student Loans, and salary sacrifice. The band step table above includes an indicative monthly net figure (assuming standard 1257L code and active pension), while our NHS Pay Calculator lets you customise tax codes, Student Loans, and unsocial hours.',
        ],
      },
      {
        heading: 'High Cost Area Supplement & UK Regional Pay Differences',
        paragraphs: [
          'Staff at qualifying NHS Trusts in and around London in England receive a High Cost Area Supplement (HCAS) on top of basic pay: Inner London adds 20% (min £5,794, max £8,746), Outer London adds 15% (min £4,870, max £6,137), and Fringe adds 5% (min £1,346, max £2,270) in 2026/2027. Not every Trust near London qualifies, and HCAS is disabled automatically when Scotland, Wales, or Northern Ireland is selected.',
          'NHS pay is devolved across the UK: selecting Scotland loads 2026/2027 Scottish STAC scales with a 36.0-hour working week, while Wales and Northern Ireland model the 37.5-hour AfC parity framework—always verify local Welsh Government or DoH NI pay circulars against your Trust payslip.',
        ],
        links: [
          { label: 'Project retirement accrual in our NHS Pension Calculator', href: '/nhs-pension-calculator/' },
          { label: 'Check member brackets in the NHS Pension Contribution Calculator', href: '/nhs-pension-contribution-calculator/' },
          { label: 'Estimate maternity pay in our NHS Maternity Pay Calculator', href: '/nhs-maternity-pay-calculator/' },
          { label: 'Check Section 14 leave in the NHS Sick Pay Calculator', href: '/nhs-sick-pay-calculator/' },
          { label: 'Estimate Section 16 payouts in the NHS Redundancy Pay Calculator', href: '/nhs-redundancy-pay-calculator/' },
        ],
      },
    ],
    howItWorksHeading: 'How the NHS Band Calculator Works',
    howItWorks: [
      'This NHS band calculator retrieves the 2026/2027 Agenda for Change salary table for your selected UK nation (England/rUK 37.5h or Scotland 36.0h), applies any England London HCAS rules (including official min/max caps), and computes your basic hourly rate.',
      'For every step in your chosen band and for your selected Target Band promotion comparison, it also runs the 2026/2027 NHS Pension, Income Tax (1257L default), and Class 1 National Insurance calculation so you can compare gross gains alongside an indicative monthly net figure.',
    ],
    payrollContext:
      'When promoted from the top of one band to the entry point of the next band (for example Band 5 Top to Band 6 Entry, or Band 6 Top to Band 7 Entry), Agenda for Change rules ensure your starting salary sits on the next band above your previous basic pay, unlocking further progression.',
    example: {
      scenarioTitle: 'Promoting from Band 5 Top to Band 6 Entry (England, Outside London)',
      inputsSummary: ['Current: Band 5 Top (£39,043)', 'Target: Band 6 Entry (£39,959)'],
      outputsSummary: [
        { label: 'Annual Gross Increase', value: '+£916.00 / yr' },
        { label: 'Monthly Gross Increase', value: '+£76.33 / mo' },
        { label: 'Band 6 Top Ceiling', value: '£48,117.00 / yr' },
      ],
      explanation:
        'Illustrative full-time comparison: stepping from Band 5 Top into Band 6 Entry adds £916/year gross initially while unlocking progression up to £48,117 at Band 6 Top.',
    },
    assumptions: [
      'Displays full-time basic annual salaries (37.5 hours/week in England, Wales, and Northern Ireland; 36.0 hours/week in Scotland), effective 1 April 2026.',
      'Indicative monthly net figures in the band table assume standard 1257L HMRC tax code, active 2015 NHS Pension membership, and no Student Loan or unsocial hours.',
    ],
    limitations: [
      'Does not accept custom part-time weekly hours, Student Loans, or variable shift enhancements—use our NHS Pay Calculator for custom hours and deductions.',
      'Band 1 is closed to new entrants and omitted; doctors, dentists, and Very Senior Managers (VSM) have separate pay structures.',
      'Wales and Northern Ireland use the 37.5h AfC parity reference rather than separate local circular tables.',
    ],
    conclusionSection: {
      heading: 'Choosing the Right NHS Band Comparison',
      paragraphs: [
        'Use this NHS Band Calculator to benchmark Band 2 to Band 9 pay points, compare Band 5 and Band 6 progression steps, or check how London HCAS changes total gross pay. Once you have selected a target pay point, use our NHS Salary Calculator for gross period conversions or our NHS Pay Calculator to model part-time hours and personalised net take-home pay, and confirm final terms with your Trust HR team.',
      ],
      links: [
        { label: 'Compare part-time hours & net payslips in the NHS Pay Calculator', href: '/nhs-pay-calculator/' },
        { label: 'Convert salary periods & uplifts in the NHS Salary Calculator', href: '/nhs-salary-calculator/' },
      ],
    },
    faqHeading: 'NHS Pay Bands FAQs',
    faqs: [
      {
        question: 'What is an NHS Band Calculator?',
        answer:
          'It is a free comparison tool that lets NHS staff inspect 2026/2027 Agenda for Change pay bands (Bands 2 to 9), compare Entry, Intermediate, and Top pay points, check London HCAS weighting, and estimate gross and net differences when moving between bands.',
      },
      {
        question: 'What are the NHS pay bands for 2026/2027?',
        answer:
          'In England for 2026/2027 (effective 1 April 2026), full-time Agenda for Change bands run from Band 2 (£25,272) up to Band 9 (£112,782–£129,783), with Band 1 closed to new entrants. Scotland sets separate STAC scales on a 36-hour working week.',
      },
      {
        question: 'How much does NHS Band 5 pay in 2026/2027?',
        answer:
          'Using this band 5 NHS pay calculator for England (37.5h/week, Outside London), Band 5 pays £32,073 at Entry (£16.40/hr), £34,592 at Intermediate (£17.69/hr), and £39,043 at Top (£19.97/hr). In Scotland (36h/week), Band 5 ranges from £34,544 to £43,039.',
      },
      {
        question: 'How much does NHS Band 6 pay in 2026/2027?',
        answer:
          'In our band 6 NHS pay 2026 calculator for England (37.5h/week, Outside London), Band 6 pays £39,959 at Entry (£20.44/hr), £42,170 at Intermediate (£21.57/hr), and £48,117 at Top (£24.61/hr). In Scotland (36h/week), Band 6 ranges from £43,231 to £52,679.',
      },
      {
        question: 'What is the difference between NHS Band 5 and Band 6?',
        answer:
          'Band 6 roles generally carry greater clinical, specialist, or supervisory responsibility than Band 5 posts and pay £39,959–£48,117 in England (2026/2027) compared with £32,073–£39,043 at Band 5—a £916 initial jump from Band 5 Top to Band 6 Entry and £9,074 higher top ceiling.',
      },
      {
        question: 'What are NHS pay points?',
        answer:
          'Pay points (Entry, Intermediate, and Top) are the specific salary steps inside an Agenda for Change pay band. Not every band has an intermediate point—Bands 2, 3, and 4 only have Entry/Single and Top points, whereas Bands 5 to 9 have three points.',
      },
      {
        question: 'How does NHS pay progression work?',
        answer:
          'Progression to the next pay point requires completing the required years of experience in the band (typically 2 to 5 years depending on band) plus meeting appraisal and mandatory training conditions—it is not automatic solely from length of service.',
      },
      {
        question: 'How do I calculate my NHS part-time salary?',
        answer:
          'Multiply the full-time salary for your band and step by your contracted weekly hours, then divide by standard full-time hours (37.5 in England/Wales/NI or 36.0 in Scotland). For interactive part-time hours and net pay, use our NHS Pay Calculator.',
      },
      {
        question: 'Can I calculate my NHS hourly pay?',
        answer:
          'Yes. The band breakdown table above shows the derived basic hourly rate for every pay point in your chosen band, calculated by dividing annual basic salary (excluding HCAS) by 1,955.36 hours (rUK) or 1,877.14 hours (Scotland).',
      },
      {
        question: 'Does NHS band salary include High Cost Area Supplement?',
        answer:
          'Published Agenda for Change band tables exclude HCAS. Selecting Inner London (+20%, £5,794–£8,746), Outer London (+15%, £4,870–£6,137), or Fringe (+5%, £1,346–£2,270) in the calculator adds the 2026/2027 supplement for eligible England Trusts.',
      },
      {
        question: 'Are NHS pay bands the same across England, Scotland, Wales and Northern Ireland?',
        answer:
          'No. NHS pay is devolved: Scotland uses distinct STAC pay points and a 36.0-hour full-time week, while England, Wales, and Northern Ireland operate 37.5-hour weeks under separate national health circulars.',
      },
      {
        question: 'Is NHS band salary the same as take-home pay?',
        answer:
          'No. Band salaries are gross pay before Income Tax, Class 1 National Insurance, NHS Pension contributions, and any Student Loan deductions. Indicative monthly net estimates are shown in the band table, or use our NHS Pay Calculator for a tailored net breakdown.',
      },
    ],
    relatedCalculators: [
      'nhs-pay-calculator',
      'nhs-salary-calculator',
      'nhs-pension-calculator',
      'nhs-tax-calculator',
    ],
    relatedGuides: [
      'nhs-pay-bands-explained',
      'how-to-calculate-nhs-take-home-pay-after-tax',
      'nhs-pension-contributions-explained',
    ],
    officialSources: [
      {
        title: 'NHS Employers – Pay Scales for 2026/27',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/articles/pay-scales-202627',
        description: 'Official 2026/27 England Agenda for Change pay bands and points effective 1 April 2026.',
      },
      {
        title: 'NHS Pay Progression Framework',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/articles/pay-progression',
        description: 'Official rules and appraisal conditions for moving between NHS pay points.',
      },
      {
        title: 'NHS Employers – NHS Terms and Conditions of Service Handbook',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/publications/tchandbook',
        description: 'Official guidance on Agenda for Change bands, hours, and High Cost Area Supplements.',
      },
      {
        title: 'NHS Scotland Agenda for Change Pay Circulars',
        publisher: 'NHS Scotland Publications',
        url: 'https://www.publications.scot.nhs.uk/',
        description: 'Official Scottish STAC pay bands and 36-hour working week scales.',
      },
    ],
    lastUpdated: '2026-12-02',
  },
  {
    slug: 'nhs-pay-rise-calculator',
    title: 'NHS Pay Rise Calculator (2026/2027)',
    shortTitle: 'NHS Pay Rise Calculator',
    category: 'nhs-pay-calculators',
    iconName: 'TrendingUp',
    metaTitle: 'NHS Pay Rise Calculator 2026/2027 | Take-Home & Back Pay',
    metaDescription:
      'Use our free NHS Pay Rise Calculator for 2026/2027 to estimate your gross pay rise, monthly net take-home gain after tax and pension, and back pay arrears.',
    shortDescription:
      'Calculate your 2026/2027 NHS pay rise in gross and net take-home pay after tax, NI, and NHS Pension tier changes, plus lump-sum back pay arrears.',
    intro:
      'Use our free NHS Pay Rise Calculator to estimate 2026/2027 gross increases, net monthly take-home pay after tax and pension, and back pay arrears across all UK nations.',
    isPopular: true,
    calculatorSectionHeading: 'Calculate Your NHS Pay Rise & Back Pay',
    calculatorSectionDescription:
      'Choose whether to add a pay rise percentage or check the 2026/2027 3.3% Agenda for Change award, then select your UK nation, pay band, contracted hours, and deductions.',
    howToUseHeading: 'How to Use the NHS Pay Rise Calculator',
    howToUse: [
      'Choose your Calculation Mode: select Add Pay Rise (+%) to model a proposed pay award on top of your salary, or 2026/27 Award Check to treat the 2026/2027 AfC pay point as your uplifted salary and see your pre-award baseline.',
      'Select your UK nation (England, Wales, Scotland, or Northern Ireland), Agenda for Change band and step (or enter a custom salary), pay rise percentage (defaulting to 3.3%), contracted weekly hours, and any London HCAS zone.',
      'Enter expected Back Pay Months (0–12) plus your tax code, NHS Pension status, and Student Loan plan to compare your gross increase against your actual monthly net take-home gain.',
    ],
    referenceTableHeading: '2026/2027 NHS Pay Rise Impact by Band (3.3% England Award)',
    referenceTableIntro: [
      'Effective from 1 April 2026, the England Agenda for Change pay award uplifted basic salaries by 3.3%. However, the actual extra cash reaching your bank account each month depends on Income Tax (20% or 40%), Class 1 National Insurance (8% or 2%), NHS Pension contribution tiers, and any Student Loan deductions.',
      'The table below shows the illustrative gross annual gain and indicative monthly net gain from a 3.3% uplift across full-time England Bands 2–9 (37.5h/week, Outside London, 1257L tax code, active NHS Pension):',
    ],
    referenceTable: {
      caption: 'Illustrative 2026/2027 3.3% England NHS Pay Rise Impact (Full-Time, Outside London)',
      headers: ['Pay Band (Step)', 'Pre-Award Pay', '2026/27 Pay (+3.3%)', 'Annual Gross Gain', 'Est. Net Gain / Mo'],
      rows: [
        ['Band 2 (Single)', '£24,464.67', '£25,272', '+£807.33', '+£44.94'],
        ['Band 3 (Entry)', '£24,937.08', '£25,760', '+£822.92', '+£45.81'],
        ['Band 4 (Entry)', '£27,485.00', '£28,392', '+£907.00', '+£50.49'],
        ['Band 5 (Entry)', '£31,048.40', '£32,073', '+£1,024.60', '+£55.81'],
        ['Band 5 (Top)', '£37,795.74', '£39,043', '+£1,247.26', '+£66.69'],
        ['Band 6 (Entry)', '£38,682.48', '£39,959', '+£1,276.52', '+£68.26'],
        ['Band 6 (Top)', '£46,579.86', '£48,117', '+£1,537.14', '+£82.19'],
        ['Band 7 (Entry)', '£47,809.29', '£49,387', '+£1,577.71', '+£84.36'],
        ['Band 7 (Top)', '£54,709.58', '£56,515', '+£1,805.42', '+£101.18'],
        ['Band 8a (Entry)', '£55,690.22', '£57,528', '+£1,837.78', '+£87.97'],
        ['Band 9 (Entry)', '£109,179.09', '£112,782', '+£3,602.91', '+£151.63'],
      ],
    },
    referenceTableLink: {
      label: 'Compare every Band 2–9 pay point side by side in our NHS Band Calculator',
      href: '/nhs-band-calculator/',
    },
    takeHomeSectionHeading: 'Why Your Net NHS Pay Rise Is Smaller Than the Headline Percentage',
    takeHomeParagraphs: [
      'When an NHS pay rise of 3.3% or 5% is announced, that headline percentage applies to gross basic salary before statutory deductions. On every extra pound of basic pay, full-time staff in England, Wales, and Northern Ireland typically pay NHS Pension contributions (5.2%–12.5% depending on tier), Income Tax (20% Basic Rate or 40% Higher Rate after Net Pay pension relief), Class 1 National Insurance (8% between £12,570 and £50,270, or 2% above), plus 9% Student Loan and 6% Postgraduate Loan if earning above plan thresholds.',
      'In practice, a basic-rate Band 5 or Band 6 employee with no Student Loan usually keeps around 65% of each extra gross pound (meaning a +£88.20/month gross rise leaves roughly +£57.65/month net), while higher-rate taxpayers or staff with Student Loans keep proportionally less.',
    ],
    example: {
      scenarioTitle: 'Band 5 Entry (£32,073) with a 3.3% Pay Rise & 3 Months Back Pay (England)',
      inputsSummary: [
        'Pre-rise salary: £32,073 (Band 5 Entry, 37.5h/wk, Outside London)',
        'Pay rise: +3.3% | NHS Pension: 8.3% | Tax code: 1257L | Back pay: 3 months',
      ],
      outputsSummary: [
        { label: 'New Annual Basic Salary', value: '£33,131.41' },
        { label: 'Annual Gross Pay Rise', value: '+£1,058.41 (+£88.20/mo)' },
        { label: 'Net Take-Home Gain', value: '+£57.65 / mo (+£691.78/yr)' },
        { label: '3 Months Back Pay (Gross / Net)', value: '£264.60 / £172.95' },
      ],
      explanation:
        'From the £88.20 monthly gross increase, £7.32 goes to NHS Pension (8.3%), £16.18 goes to Basic Rate Income Tax (20% after Net Pay pension relief), and £7.06 goes to National Insurance (8%), leaving £57.65 extra take-home pay each month.',
    },
    editorialSections: [
      {
        heading: 'Watch Out for the NHS Pension Tier Jump After a Pay Rise',
        paragraphs: [
          'Unlike UK Income Tax—which only taxes income above each threshold at the higher rate—NHS Pension Scheme member contribution tiers apply a single percentage across your entire pensionable pay. Crossing a tier threshold by even £1 increases your pension contribution rate on all pensionable earnings, not just the slice above the boundary.',
          'For example, in England for 2026/2027, crossing £35,155 shifts contributions from 8.3% to 9.8% (+1.5% across your whole salary), and crossing £52,778 shifts from 9.8% to 10.7%. Our NHS Pay Rise Calculator automatically detects tier changes and warns you whenever a pay rise triggers a higher pension band.',
        ],
        links: [
          { label: 'Check exact 2026/27 pension brackets in the NHS Pension Contribution Calculator', href: '/nhs-pension-contribution-calculator/' },
        ],
      },
      {
        heading: 'How NHS Back Pay Arrears Work in 2026/2027',
        paragraphs: [
          'NHS annual pay awards take effect from 1 April each year, but when implementation happens later in the year, staff receive a lump-sum back pay payment covering the months already worked since 1 April. Gross back pay equals your monthly pay increase multiplied by the number of arrears months (plus any pro-rata uplift on overtime, unsocial hours, and HCAS worked during that period).',
          'Because a lump-sum back payment is taxed and assessed for National Insurance in the single pay period it hits your payslip, temporary PAYE tax or NI spikes can occur in that month—though HMRC cumulative PAYE tax codes (such as 1257L) normally smooth out Income Tax over the remainder of the tax year. Class 1 National Insurance is calculated per pay period rather than cumulatively.',
        ],
        links: [
          { label: 'Calculate full payslip deductions & arrears in our NHS Pay Calculator', href: '/nhs-pay-calculator/' },
        ],
      },
      {
        heading: 'Part-Time Staff & Scotland / Wales / Northern Ireland Pay Rises',
        paragraphs: [
          'If you work part-time, percentage pay awards scale pro rata with your contracted weekly hours. Entering 22.5 or 30 hours in the Contracted Weekly Hours field automatically scales both your pre-rise and post-rise basic salary, HCAS allowance, and net take-home gain.',
          'NHS pay awards and tax bands are devolved across the UK. Selecting Scotland switches to Scottish STAC pay points, the 36.0-hour standard working week, SPPA pension brackets, and the six Scottish Income Tax bands (19%–48%), while England, Wales, and Northern Ireland use UK HMRC tax bands.',
        ],
        links: [
          { label: 'Convert gross salary periods in our NHS Salary Calculator', href: '/nhs-salary-calculator/' },
          { label: 'Check UK vs Scottish tax bands in the NHS Tax Calculator', href: '/nhs-tax-calculator/' },
        ],
      },
    ],
    howItWorksHeading: 'How the NHS Pay Rise Calculator Works',
    howItWorks: [
      'This NHS pay rise calculator runs two complete 2026/2027 payroll calculations side by side—one on your pre-rise salary and one on your post-rise salary—applying UK nation rules (37.5h rUK or 36.0h Scotland), pro-rata hours, London HCAS min/max caps, Net Pay NHS Pension contributions, Income Tax, Class 1 National Insurance, and Student Loan repayments.',
      'Subtracting the two payroll totals reveals both your headline gross increase and the real monthly net take-home pay difference, then multiplies the monthly difference by your selected Back Pay Months to estimate arrears.',
    ],
    payrollContext:
      'In Add Pay Rise mode, percentage uplifts scale full-time equivalent basic pay directly; in 2026/27 Award Check mode, pre-award basic pay is derived by dividing the 2026/2027 pay point by (1 + uplift % ÷ 100). Note that unsocial shift back pay depends on actual hours worked during the arrears window and is excluded from the basic back-pay estimate.',
    assumptions: [
      'Uses 2026/2027 UK and Scottish Income Tax bands, 8%/2% Class 1 National Insurance thresholds, NHSBSA/SPPA pension tiers, and Student Loan thresholds.',
      'Back-pay arrears assume equal monthly basic pay across the selected arrears window and exclude variable shift enhancements or overtime arrears.',
    ],
    limitations: [
      'A large lump-sum back pay payment in a single month can cause a one-off National Insurance threshold effect because Class 1 NI is assessed per pay period rather than cumulatively.',
      'If a pay award coincides with an annual increment step (pay progression), combine both changes in Custom Salary or compare steps in the NHS Band Calculator.',
    ],
    faqHeading: 'NHS Pay Rise Calculator FAQs',
    faqs: [
      {
        question: 'How do I use the NHS Pay Rise Calculator?',
        answer:
          'Select your UK nation, choose your Agenda for Change pay band and step (or enter a custom salary), set your pay rise percentage (e.g. 3.3%), enter your contracted weekly hours and back pay months, and the calculator instantly shows your gross increase, net monthly take-home gain, and estimated back pay.',
      },
      {
        question: 'What was the NHS pay rise for 2026/2027?',
        answer:
          'In England, the accepted 2026/2027 Agenda for Change pay award uplifted basic pay points by 3.3% effective from 1 April 2026—taking Band 5 Entry to £32,073 and Band 6 Entry to £39,959. Devolved awards in Scotland, Wales, and Northern Ireland follow separate national circulars.',
      },
      {
        question: 'How much of an NHS pay rise do I actually keep after tax and pension?',
        answer:
          'Most basic-rate NHS staff (20% Income Tax, 8% NI, 8.3%–9.8% NHS Pension, no Student Loan) keep roughly 63% to 66% of a gross pay rise. Higher-rate taxpayers (40% tax) or staff repaying Student Loans (9%) keep a smaller share—and crossing a higher NHS Pension tier reduces net gains further.',
      },
      {
        question: 'Is NHS back pay taxed?',
        answer:
          'Yes. NHS back pay arrears are subject to Income Tax, Class 1 National Insurance, NHS Pension contributions, and Student Loan deductions in the month they are paid. Cumulative PAYE tax codes adjust over the tax year, whereas Class 1 NI is assessed on that single pay period.',
      },
      {
        question: 'Does a pay rise apply to part-time NHS staff and London HCAS?',
        answer:
          'Yes. Part-time staff receive the same percentage pay rise scaled pro rata to their contracted weekly hours. In England, London High Cost Area Supplements (20% Inner, 15% Outer, 5% Fringe) also move proportionally within official minimum and maximum caps.',
      },
    ],
    relatedCalculators: [
      'nhs-pay-calculator',
      'nhs-salary-calculator',
      'nhs-band-calculator',
      'nhs-pension-contribution-calculator',
    ],
    relatedGuides: [
      'calculate-nhs-take-home-pay-after-tax-and-pension',
      'how-to-calculate-nhs-take-home-pay-after-tax',
      'nhs-pay-bands-explained',
      'nhs-pension-contributions-explained',
    ],
    officialSources: [
      {
        title: 'NHS Employers – Pay Scales for 2026/27',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/articles/pay-scales-202627',
        description: 'Official 2026/27 England Agenda for Change pay scales effective 1 April 2026.',
      },
      {
        title: 'NHSBSA – Member Contribution Tiers',
        publisher: 'NHS Business Services Authority',
        url: 'https://www.nhsbsa.nhs.uk/member-hub/cost-being-scheme',
        description: 'Official NHS Pension Scheme member contribution tiers and thresholds.',
      },
      {
        title: 'GOV.UK – Income Tax & National Insurance Rates',
        publisher: 'HM Revenue & Customs',
        url: 'https://www.gov.uk/income-tax-rates',
        description: 'Official 2026/27 Income Tax bands, Personal Allowance, and Class 1 NI rates.',
      },
    ],
    lastUpdated: '2026-12-02',
  },
];
