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
    relatedGuides: ['nhs-pay-bands-explained', 'nhs-pension-contributions-explained'],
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
    lastUpdated: '2026-04-10',
  },
  {
    slug: 'nhs-salary-calculator',
    title: 'NHS Salary Calculator UK (2026/2027)',
    shortTitle: 'NHS Salary Calculator',
    category: 'nhs-pay-calculators',
    iconName: 'TrendingUp',
    metaTitle: 'NHS Salary Calculator UK 2026/27 | NHS Pay Rise Calculator',
    metaDescription:
      'Free NHS salary calculator UK for 2026/27. Convert gross pay across annual, monthly, weekly and hourly rates, and use our NHS pay rise 2026/27 calculator.',
    shortDescription:
      'Convert gross UK NHS salaries across pay periods and simulate the 2026/27 pay rise, increment step, or band promotion.',
    intro:
      'Use our free NHS salary calculator UK tool to convert any Agenda for Change or custom NHS salary into monthly, four-weekly, weekly, daily, and hourly gross rates. Designed as both a gross salary calculator NHS staff trust and an NHS pay rise 2026/27 calculator, it lets you model the 3.3% April 2026 uplift or compare any custom pay rise or promotion percentage.',
    calculatorSectionHeading: 'NHS Salary & 2026/27 Pay Rise Calculator',
    calculatorSectionDescription:
      'Select your UK nation, Agenda for Change pay point or custom salary, London weighting, and pay rise percentage to run the NHS pay rise 2026 calculator.',
    howToUseHeading: 'How to Use the NHS Salary Calculator UK',
    howToUse: [
      'Select your UK nation (England, Wales, Scotland, or Northern Ireland) so standard annual hours (37.5h/week rUK vs 36h/week Scotland) are applied accurately.',
      'Choose an Agenda for Change pay point from Band 2 to Band 9, or enable Custom Salary to enter a medical, dental, or senior manager salary.',
      'Add any London High Cost Area Supplement and adjust the Pay Rise / Promotion Uplift percentage (defaulting to the 3.3% 2026/27 award) to use the NHS pay rise 2026/27 calculator.',
    ],
    referenceTableHeading: '2026/27 NHS Salary & Hourly Rates Across the UK',
    referenceTableIntro: [
      'Whether you work in England, Wales, Scotland, or Northern Ireland, this salary calculator NHS table compares full-time annual gross pay and basic hourly rates after the 2026/27 Agenda for Change pay award.',
    ],
    referenceTable: {
      caption: '2026/27 Gross Salary & Hourly Rate Comparison (England 37.5h vs Scotland 36h)',
      headers: ['Pay Point', 'England Annual', 'England Hourly', 'Scotland Annual', 'Scotland Hourly'],
      rows: [
        ['Band 3 Entry', '£25,760', '£13.17/hr', '£29,103', '£15.50/hr'],
        ['Band 5 Entry', '£32,073', '£16.40/hr', '£34,544', '£18.40/hr'],
        ['Band 5 Top', '£39,043', '£19.97/hr', '£43,039', '£22.93/hr'],
        ['Band 6 Entry', '£39,959', '£20.44/hr', '£43,231', '£23.03/hr'],
        ['Band 6 Top', '£48,117', '£24.61/hr', '£52,679', '£28.06/hr'],
        ['Band 7 Top', '£56,515', '£28.90/hr', '£61,466', '£32.74/hr'],
      ],
    },
    referenceTableLink: {
      label: 'Estimate your net take-home pay after tax and pension with our NHS Pay Calculator',
      href: '/nhs-pay-calculator/',
    },
    payRiseSection: {
      heading: 'NHS Pay Rise 2026/27 Calculator – How Uplifts Affect Your Salary',
      paragraphs: [
        'For 2026/27, Agenda for Change pay scales in England and Wales received a 3.3% consolidated uplift from 1 April 2026. Using the uplift percentage control in this NHS pay rise 2026 calculator, you can measure exactly how much a 3.3% pay rise—or a custom increment jump or promotion—adds to your annual, monthly, weekly, and hourly gross pay.',
        'Because the 2026/27 award is consolidated, your basic hourly rate rises by the same percentage, which also lifts Section 2 unsocial hours enhancements, Section 3 overtime rates, and 1/54th CARE pension accrual. To see how much of a pay rise stays in your bank account after Income Tax, NI, and pension tiers, switch to our NHS Take-Home Pay Calculator.',
      ],
    },
    howItWorksHeading: 'How the NHS Salary Calculator Works',
    howItWorks: [
      'Annual gross salary (including optional London HCAS weighting) is divided by 12 for monthly gross pay, 13 for four-weekly bank/weekly payroll equivalents, 52.1429 (365 ÷ 7) for weekly gross pay, and 260.714 for daily gross pay.',
      'Your basic hourly rate is derived strictly from annual salary divided by standard annual hours: 1,955.36 hours in England, Wales, and Northern Ireland (37.5h × 52.1429 weeks) or 1,877.14 hours in NHS Scotland (36.0h × 52.1429 weeks).',
      'When running the NHS pay rise 2026/27 calculator comparison, both your baseline gross pay and uplifted annual, monthly, and hourly figures are calculated side by side so you can benchmark pay awards, increment jumps, or job offers cleanly.',
    ],
    payrollContext:
      'When comparing job offers across NHS England and NHS Scotland, always check both the headline salary and the standard weekly working hours (37.5h vs 36h), as the hourly rate gap can be significantly larger than the annual difference.',
    example: {
      scenarioTitle: 'Band 5 Top Point (£39,043) Comparing +3.3% Pay Rise Uplift',
      inputsSummary: ['Base Salary: £39,043', 'Jurisdiction: England (37.5h/week)', 'Comparison Uplift: +3.3%'],
      outputsSummary: [
        { label: 'Current Monthly Gross', value: '£3,253.58' },
        { label: 'Current Basic Hourly Rate', value: '£19.97 / hr' },
        { label: 'Uplifted Annual Gross (+3.3%)', value: '£40,331.42' },
        { label: 'Annual Gross Gain', value: '+£1,288.42' },
      ],
      explanation: 'A 3.3% gross uplift on £39,043 adds £107.37 per month (+£0.66/hr) before Income Tax, National Insurance, and NHS Pension deductions.',
    },
    assumptions: [
      'All figures shown are gross earnings before Income Tax, Class 1 National Insurance, and NHS Pension deductions.',
      'NHS payroll uses 52.1429 weeks (365 ÷ 7) per year to derive weekly and basic hourly pay rates.',
    ],
    limitations: [
      'Does not calculate net take-home deductions; use the NHS Pay Calculator to model payslip tax, NI, and pension impact.',
      'Does not include variable shift enhancements or overtime unless simulated via a Custom Salary figure.',
    ],
    faqHeading: 'NHS Salary Calculator & 2026/27 Pay Rise FAQs',
    faqs: [
      {
        question: 'How does the NHS pay rise 2026/27 calculator work?',
        answer:
          'Enter your current salary or Agenda for Change band, choose your UK nation and any London HCAS zone, and set the uplift percentage (3.3% for the 2026/27 AfC award, or any custom percentage). The NHS pay rise 2026 calculator immediately shows your uplifted annual, monthly, and hourly gross pay alongside the exact gross increase.',
      },
      {
        question: 'How many weeks are in an NHS payroll year?',
        answer:
          'NHS payroll calculates weekly and hourly rates using 52.1429 weeks (365 ÷ 7) rather than 52 flat weeks, ensuring consistent annualised pay across leap-year and standard-year calendars.',
      },
      {
        question: 'Does London HCAS increase my NHS basic hourly rate for overtime?',
        answer:
          'No. Although London High Cost Area Supplements increase your total annual and monthly gross salary, Agenda for Change overtime and unsocial hours multipliers are calculated on basic salary excluding HCAS.',
      },
      {
        question: 'Why is the NHS Scotland hourly rate higher than England for the same band?',
        answer:
          'NHS Scotland operates both higher STAC pay points and a shorter 36.0-hour standard full-time working week (1,877.14 hours/year vs 1,955.36 hours/year in England), lifting the basic hourly rate substantially.',
      },
    ],
    relatedCalculators: [
      'nhs-pay-calculator',
      'nhs-band-calculator',
      'nhs-unsocial-hours-calculator',
      'nhs-tax-calculator',
    ],
    relatedGuides: ['nhs-pay-bands-explained'],
    officialSources: [
      {
        title: 'Agenda for Change Pay Circulars',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/articles/pay-scales-202627',
        description: 'Official 2026/27 AfC salary scales and hours guidance.',
      },
    ],
    lastUpdated: '2026-04-10',
  },
  {
    slug: 'nhs-band-calculator',
    title: 'NHS Band Calculator (2026/2027)',
    shortTitle: 'NHS Band Calculator',
    category: 'nhs-pay-calculators',
    iconName: 'Layers',
    metaTitle: 'NHS Band Calculator 2026/27 | NHS Pay Bands Calculator',
    metaDescription:
      'Free 2026/27 NHS band calculator & NHS pay bands calculator. Compare Band 2–9 steps, Band 6 & Band 7 NHS pay, London HCAS, and net promotion gains.',
    shortDescription:
      'Interactive NHS pay bands calculator comparing Band 2–9 Entry, Intermediate, and Top pay points, London HCAS tiers, and hourly rates side by side.',
    intro:
      'Use our free NHS band calculator to explore and compare every 2026/2027 Agenda for Change pay band from Band 2 to Band 9 across England, Wales, Scotland, and Northern Ireland. Built as a complete NHS pay bands calculator and NHS pay band calculator, it lets you check your current pay step, model promotion jumps, or use it as a Band 6 NHS pay 2026 calculator or Band 7 NHS pay calculator with London weighting and net monthly estimates.',
    isPopular: true,
    calculatorSectionHeading: 'Compare NHS Pay Bands & Promotion Steps',
    calculatorSectionDescription:
      'Select your UK nation, London High Cost Area Supplement, current band, and target band below in our 2026/27 NHS pay bands calculator.',
    howToUseHeading: 'How to Use the NHS Pay Band Calculator',
    howToUse: [
      'Select your UK nation (England, Wales, Scotland, or Northern Ireland) and High Cost Area Supplement (Outside London, Inner London, Outer London, or Fringe) in the NHS pay band calculator.',
      'Choose your current NHS pay band and step—or click a quick preset such as Band 6 Entry to Top or Band 6 Top to Band 7 Entry—to inspect annual gross, hourly rate, and estimated monthly net pay.',
      'Select a target band and increment step to compare gross promotion gains and net monthly take-home differences after NHS Pension, Income Tax, and National Insurance.',
    ],
    referenceTableHeading: '2026/27 NHS Pay Bands 2–9 & London Weighting Caps',
    referenceTableIntro: [
      'The table below summarises 2026/27 England Agenda for Change pay bands from Band 2 to Band 9 alongside Inner and Outer London HCAS allowances—helping you benchmark Band 5, Band 6 (£39,959–£48,117), and Band 7 (£49,387–£56,515) pay ceilings at a glance.',
    ],
    referenceTable: {
      caption: '2026/27 NHS England Pay Progression Ladders & London HCAS Caps',
      headers: ['Band', '2026/27 Entry', '2026/27 Top', 'Inner London (+20% Cap)', 'Outer London (+15% Cap)'],
      rows: [
        ['Band 2', '£25,272', '£25,272', '+£5,794 (min)', '+£4,870 (min)'],
        ['Band 3', '£25,760', '£27,476', '+£5,794 (min)', '+£4,870 (min)'],
        ['Band 4', '£28,392', '£31,157', '+£5,794 – £6,231', '+£4,870 (min)'],
        ['Band 5', '£32,073', '£39,043', '+£6,415 – £7,809', '+£4,870 – £5,856'],
        ['Band 6', '£39,959', '£48,117', '+£7,992 – £8,746', '+£5,994 – £6,137'],
        ['Band 7', '£49,387', '£56,515', '+£8,746 (max)', '+£6,137 (max)'],
        ['Band 8a', '£57,528', '£64,750', '+£8,746 (max)', '+£6,137 (max)'],
      ],
    },
    referenceTableLink: {
      label: 'Calculate full net take-home pay with Student Loans & unsocial hours in our NHS Pay Calculator',
      href: '/nhs-pay-calculator/',
    },
    payRiseSection: {
      heading: 'Band 6 & Band 7 NHS Pay 2026/27 Explained',
      paragraphs: [
        'If you are using this tool as a Band 6 NHS pay 2026 calculator, England full-time Band 6 salaries start at £39,959 (Entry, £20.44/hr), rise to £42,170 (Intermediate after 2 years), and reach £48,117 (Top after 5 years, £24.61/hr). In NHS Scotland, Band 6 runs from £43,231 to £52,679 on a 36-hour standard working week.',
        'If you are checking a promotion with our Band 7 NHS pay calculator, England Band 7 runs from £49,387 (Entry, £25.26/hr) to £51,930 (Intermediate) and £56,515 (Top, £28.90/hr)—or £52,845 to £61,466 in Scotland. Because Band 7 pay points sit around the £50,270 UK Higher Rate tax threshold and the £52,778 NHS Pension tier boundary (moving from 9.8% to 10.7% in England/Wales), comparing net monthly pay before and after promotion is essential.',
      ],
    },
    howItWorksHeading: 'How the NHS Band Calculator Works',
    howItWorks: [
      'This NHS band calculator retrieves the official 2026/27 Agenda for Change salary table for your selected nation, applies High Cost Area Supplement rules (including Inner London £5,794–£8,746, Outer London £4,870–£6,137, and Fringe £1,346–£2,270 caps), and calculates your basic hourly rate.',
      'For promotion comparisons, it runs both your current pay point and target pay point through the full 2026/27 NHS Pension, Income Tax, and National Insurance engine so you can see the genuine take-home gain—especially when stepping into Band 6 or Band 7 crosses an NHS Pension tier cliff or the 40%/42% Higher Rate tax threshold.',
    ],
    payrollContext:
      'When promoted from the top of one band to the entry point of the next band (for example Band 5 Top to Band 6 Entry, or Band 6 Top to Band 7 Entry), Agenda for Change pay progression rules ensure your basic salary steps onto the next band above your existing pay, unlocking further annual increments.',
    example: {
      scenarioTitle: 'Promoting from Band 5 Top to Band 6 Entry (England, Outside London)',
      inputsSummary: ['Current: Band 5 Top (£39,043)', 'Target: Band 6 Entry (£39,959)'],
      outputsSummary: [
        { label: 'Annual Gross Increase', value: '+£916.00 / yr' },
        { label: 'Monthly Gross Increase', value: '+£76.33 / mo' },
        { label: 'Band 6 Top Ceiling', value: '£48,117.00 / yr' },
      ],
      explanation:
        'Stepping from Band 5 Top into Band 6 Entry adds £916 initially, while unlocking future progression up to £48,117 at Top of Band 6.',
    },
    assumptions: [
      'Reflects full-time basic annual salaries (37.5 hours/week in rUK, 36.0 hours/week in Scotland).',
      'Net monthly comparison assumes standard 1257L tax code and active 2015 NHS Pension membership.',
    ],
    limitations: [
      'Local transitional pay protection arrangements can vary when moving roles with regular unsocial hours.',
      'Band 1 is closed to new starters and omitted; Very Senior Managers (VSM) and medical staff are paid outside AfC bands.',
    ],
    faqHeading: 'NHS Pay Bands Calculator FAQs',
    faqs: [
      {
        question: 'What is Band 6 NHS pay in 2026/27?',
        answer:
          'Using our Band 6 NHS pay 2026 calculator for England (37.5h/week), Band 6 Entry is £39,959, Intermediate (2 years) is £42,170, and Top (5 years) is £48,117 before London weighting. In Scotland (36h/week), Band 6 ranges from £43,231 to £52,679.',
      },
      {
        question: 'What is Band 7 NHS pay in 2026/27 and what is the monthly take-home?',
        answer:
          'In England for 2026/27, Band 7 runs from £49,387 (Entry) to £51,930 (Intermediate) and £56,515 (Top). Selecting Band 7 in the Band 7 NHS pay calculator above shows estimated monthly net take-home pay after 9.8%–10.7% NHS Pension, Income Tax, and National Insurance.',
      },
      {
        question: 'How long does it take to reach the top of Band 5, Band 6, or Band 7?',
        answer:
          'Under Agenda for Change, Band 5 normally moves from Entry to Intermediate after 2 years and to Top after 4 years; Bands 6 and 7 typically reach Intermediate after 2 years and Top after 5 years, subject to satisfactory appraisal.',
      },
      {
        question: 'Why does my net pay barely rise when moving between certain pay steps?',
        answer:
          'NHS Pension contribution tiers apply across your whole pensionable salary once crossed. Moving past £35,155 (from 8.3% to 9.8%) or £52,778 (from 9.8% to 10.7%) in England/Wales can absorb part of an increment until further pay rises offset the higher pension tier.',
      },
      {
        question: 'How do London HCAS minimum and maximum caps work across bands?',
        answer:
          'Inner London adds 20% of basic salary (minimum £5,794, maximum £8,746 in 2026/27), Outer London adds 15% (£4,870–£6,137), and Fringe adds 5% (£1,346–£2,270). Lower bands benefit from the floor while Band 6 Top and above hit the ceiling.',
      },
    ],
    relatedCalculators: [
      'nhs-pay-calculator',
      'nhs-salary-calculator',
      'nhs-pension-calculator',
      'nhs-tax-calculator',
    ],
    relatedGuides: ['nhs-pay-bands-explained'],
    officialSources: [
      {
        title: 'NHS Pay Progression Framework',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/articles/pay-progression',
        description: 'Guidance on step progression timelines in Agenda for Change.',
      },
    ],
    lastUpdated: '2026-04-10',
  },
];
