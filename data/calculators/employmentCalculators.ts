import type { CalculatorDefinition } from '@/types/calculator';

export const EMPLOYMENT_CALCULATORS: CalculatorDefinition[] = [
  {
    slug: 'nhs-annual-leave-calculator',
    title: 'NHS Annual Leave Calculator (2026/2027)',
    shortTitle: 'NHS Annual Leave Calculator',
    category: 'nhs-employment-calculators',
    iconName: 'CalendarCheck',
    metaTitle: 'NHS Annual Leave Calculator 2026/27 | England & Scotland',
    metaDescription:
      'Free NHS annual leave calculator for 2026/2027. Work out Agenda for Change days, hours, part-time pro-rata, and NHS Scotland 36-hour entitlements.',
    shortDescription:
      'Calculate Section 13 NHS annual leave in days, hours, and shifts by service length, contracted hours, and UK nation (37.5h vs 36h Scotland).',
    intro:
      'Use our free NHS annual leave calculator for 2026/2027 to work out your exact Agenda for Change holiday entitlement in days, hours, and 11.5h/12h shifts across England, Wales, Northern Ireland (37.5h week) and NHS Scotland (36.0h week).',
    isPopular: true,
    isFeatured: true,
    calculatorSectionHeading: 'Calculate Your NHS Annual Leave in Days & Hours',
    calculatorSectionDescription:
      'Enter your UK nation, reckonable service years, contracted weekly hours, and months in the leave year using this annual leave calculator NHS staff use to verify Section 13 annual leave and bank holiday pots.',
    howToUseHeading: 'How to Use the NHS Annual Leave Calculator',
    howToUse: [
      'Select your UK nation: England, Wales, and Northern Ireland use a 37.5-hour full-time week (7.5 hours/day), whereas NHS Scotland uses a 36.0-hour week (7.2 hours/day).',
      'Enter your total years of continuous or reckonable NHS service to match the Agenda for Change Section 13 leave tier (0–4 years, 5–9 years, or 10+ years) and choose 8, 9, or 10 public holidays if your Trust or Health Board varies.',
      'Enter your contracted weekly hours and months worked in the current leave year (1 April to 31 March) to view your pro-rata annual leave hours, bank holiday hours, and 11.5h/12h clinical shift equivalents.',
    ],
    referenceTableHeading: 'NHS Annual Leave Entitlement Table (2026/2027)',
    referenceTableIntro: [
      'Under Agenda for Change Section 13, all NHS pay bands (Band 2 through Band 9) follow the same service-based annual leave structure across England, Scotland, Wales, and Northern Ireland. Entitlement increases automatically after 5 years and 10 years of reckonable NHS service.',
      'While the number of full-time days is identical (35, 37, or 41 total days including 8 standard public holidays), total full-time hours differ between England/Wales/NI (7.5 hours per day) and NHS Scotland (7.2 hours per day under the 36-hour working week):',
    ],
    referenceTable: {
      caption: 'NHS Section 13 Full-Time Annual Leave Entitlements (England 37.5h vs NHS Scotland 36h)',
      headers: ['NHS Service Length', 'Base Days + BH', 'Total Days', 'England Hours (7.5h/d)', 'Scotland Hours (7.2h/d)'],
      rows: [
        ['On appointment (< 5 yrs)', '27 + 8 days', '35 days', '262.5 hrs', '252.0 hrs'],
        ['After 5 years service', '29 + 8 days', '37 days', '277.5 hrs', '266.4 hrs'],
        ['After 10 years service', '33 + 8 days', '41 days', '307.5 hrs', '295.2 hrs'],
      ],
    },
    referenceTableLink: {
      label: 'Check enhanced bank holiday shift pay rates in the NHS Bank Holiday Pay Calculator',
      href: '/nhs-bank-holiday-pay-calculator/',
    },
    takeHomeSectionHeading: 'How Do I Calculate My NHS Annual Leave?',
    takeHomeParagraphs: [
      'If you have ever asked “how do I calculate my NHS annual leave?”, the official Agenda for Change Section 13 method converts your day entitlement into hours first so that full-time, part-time, and long-day shift patterns stay completely fair.',
      'Follow the four-step formula below—or enter your numbers into the annual leave NHS calculator above—to confirm your exact leave pot for the 1 April to 31 March leave year:',
      '1. Find your base tier + public holidays: 27 + 8 = 35 days (under 5 years), 29 + 8 = 37 days (5–9 years), or 33 + 8 = 41 days (10+ years). 2. Multiply total days by your nation’s standard day (7.5 hours in England/Wales/NI, or 7.2 hours in NHS Scotland). 3. Multiply by your Whole Time Equivalent (WTE) ratio (Contracted Weekly Hours ÷ 37.5, or ÷ 36.0 in Scotland). 4. If you started mid-year or crossed a 5-year or 10-year milestone, pro-rate by months worked ÷ 12.',
    ],
    example: {
      scenarioTitle: 'Band 5 Nurse with 6 Years NHS Service Working 30 Hours/Week (England)',
      inputsSummary: [
        'Nation: England (37.5h week / 7.5h day)',
        'Service: 6 years (29 + 8 = 37 days tier)',
        'Hours: 30h / week (0.80 WTE) · 12 months',
      ],
      outputsSummary: [
        { label: 'Pro-Rata Annual Leave Hours', value: '174 hrs (23.2 days)' },
        { label: 'Pro-Rata Bank Holiday Hours', value: '48 hrs (6.4 days)' },
        { label: 'Total Leave Hours Pot', value: '222 hrs (29.6 days)' },
        { label: '11.5h Long-Day Shift Equivalent', value: '19.3 shifts' },
      ],
      explanation:
        'At 0.80 WTE with 6 years of NHS service, the full-time 277.5-hour pot (37 days × 7.5h) scales cleanly by 0.80 to 222 hours—enough for 19 full 11.5-hour long days plus 3.5 hours remaining.',
    },
    editorialSections: [
      {
        heading: 'NHS Scotland Annual Leave Calculator Guide (36-Hour Week)',
        paragraphs: [
          'Using a dedicated NHS Scotland annual leave calculator is essential because NHS Scotland operates a 36.0-hour standard full-time working week rather than the 37.5-hour week used in England, Wales, and Northern Ireland. Under STAC Agenda for Change terms, a standard Scottish working day is 7.2 hours (36.0 ÷ 5), meaning your leave hours pot is calibrated specifically to 36-hour weekly rosters.',
          'Your day entitlement in Scotland remains 27 days (<5 years), 29 days (5–9 years), and 33 days (10+ years) plus 8 general public holidays (though some Scottish Health Boards allocate 9 or 10 local public holidays—selectable in our annual leave calculator NHS Scotland tool above). For part-time staff in Scotland, WTE is calculated by dividing contracted weekly hours by 36.0 (for example, 28.8 hours ÷ 36.0 = 0.80 WTE).',
        ],
        table: {
          caption: '2026/2027 NHS Scotland Annual Leave Entitlements (36-Hour Week, 7.2h/Day, Incl. 8 PH)',
          headers: ['NHS Service Tier', 'Full-Time (36.0h / 1.0 WTE)', '0.80 WTE (28.8h/wk)', '0.60 WTE (21.6h/wk)'],
          rows: [
            ['On appointment (< 5 yrs)', '252.0 hrs (35.0 days)', '201.6 hrs (28.0 days)', '151.2 hrs (21.0 days)'],
            ['After 5 years service', '266.4 hrs (37.0 days)', '213.12 hrs (29.6 days)', '159.84 hrs (22.2 days)'],
            ['After 10 years service', '295.2 hrs (41.0 days)', '236.16 hrs (32.8 days)', '177.12 hrs (24.6 days)'],
          ],
        },
        links: [
          { label: 'Compare Scottish 36-hour pay scales in the NHS Pay Calculator', href: '/nhs-pay-calculator/' },
          { label: 'Check Scottish Band 5 & Band 6 salaries in the NHS Band Calculator', href: '/nhs-band-calculator/' },
        ],
      },
      {
        heading: 'Part-Time NHS Annual Leave & Bank Holiday Pro-Rata Rules',
        paragraphs: [
          'Part-time NHS staff receive the exact same proportion of annual leave and bank holidays as full-time colleagues, scaled by their Whole Time Equivalent (WTE). Instead of giving you Mondays off only when a Bank Holiday falls on your working day, NHS Trusts combine your base annual leave hours and your pro-rata share of all 8 Bank Holidays into a single annual leave pot on ESR or HealthRoster.',
          'Whenever a Bank Holiday falls on a day you would normally be rostered to work—and you take it off—the hours of that planned shift are deducted from your combined pot. If you work the Bank Holiday shift instead, you keep those hours in your leave pot to use another time and receive enhanced Section 2 unsocial hours pay.',
        ],
        table: {
          caption: '2026/2027 England Part-Time NHS Annual Leave Hours (37.5h Base, Incl. 8 Bank Holidays)',
          headers: ['NHS Service Tier', '37.5h (1.0 WTE)', '30.0h (0.8 WTE)', '22.5h (0.6 WTE)', '18.75h (0.5 WTE)'],
          rows: [
            ['On appointment (< 5 yrs)', '262.5 hrs (35d)', '210.0 hrs (28d)', '157.5 hrs (21d)', '131.25 hrs (17.5d)'],
            ['After 5 years service', '277.5 hrs (37d)', '222.0 hrs (29.6d)', '166.5 hrs (22.2d)', '138.75 hrs (18.5d)'],
            ['After 10 years service', '307.5 hrs (41d)', '246.0 hrs (32.8d)', '184.5 hrs (24.6d)', '153.75 hrs (20.5d)'],
          ],
        },
        links: [
          { label: 'Calculate part-time take-home pay in the NHS Pay Calculator', href: '/nhs-pay-calculator/' },
        ],
      },
      {
        heading: 'Mid-Year Starters, 5 & 10-Year Jumps, and Carry-Over Rules',
        paragraphs: [
          'The NHS leave year runs from 1 April to 31 March. If you join mid-year, your annual leave and remaining bank holidays are calculated from your start date to 31 March—use the “Months Worked in Leave Year” input in this annual leave NHS calculator to estimate partial-year accrual quickly.',
          'Under Agenda for Change Section 13, previous NHS employment counts as aggregate reckonable service towards your 5-year (+2 days) and 10-year (+6 days) thresholds even if you took a break between NHS roles. When you hit 5 or 10 years mid-year, your extra allowance is added pro rata from your anniversary date to 31 March. Annual leave also continues to accrue in full during paid or unpaid maternity leave and sickness absence.',
        ],
        links: [
          { label: 'Estimate maternity pay & leave impact in the NHS Maternity Pay Calculator', href: '/nhs-maternity-pay-calculator/' },
          { label: 'Check Section 14 sickness pay allowances in the NHS Sick Pay Calculator', href: '/nhs-sick-pay-calculator/' },
        ],
      },
    ],
    howItWorksHeading: 'How the Calculation Works',
    howItWorks: [
      'Maps your reckonable NHS service to Agenda for Change Section 13 tiers: 27 days + 8 bank holidays under 5 years, 29 days + 8 bank holidays after 5 years, and 33 days + 8 bank holidays after 10 years (with an optional 8, 9, or 10 public holiday selector for Northern Ireland and local Health Boards).',
      'Converts full-time days into annual hours using 7.5 hours per day in England, Wales, and Northern Ireland (or 7.2 hours per day in NHS Scotland’s 36-hour week), multiplies by your WTE ratio and months worked ÷ 12, and divides by 11.5h and 12h to display clinical shift equivalents.',
    ],
    payrollContext:
      'Most NHS Trusts manage annual leave in hours rather than days for clinical shift staff so that 11.5-hour or 12-hour long days deduct accurately from the combined annual leave and bank holiday pot.',
    assumptions: [
      'Defaults to the standard 8 General Public Holidays model (England/Wales/Scotland); Northern Ireland HSC Trusts (10 days) and Scottish Health Boards with 9 days can be selected above.',
      'Leave year runs from 1 April to 31 March under standard Agenda for Change rules, with WTE capped at 1.0 (full-time hours).',
    ],
    limitations: [
      'Some Trusts round calculated annual leave hours up to the nearest 0.5 hour on ESR or HealthRoster.',
      'Does not include local buy/sell annual leave schemes, carried-over leave from the previous leave year, or unsocial hours pay during leave (check local Section 13.9 WTR enhancements).',
    ],
    faqs: [
      {
        question: 'How do I calculate my NHS annual leave?',
        answer:
          'Take your Section 13 full-time entitlement (35 days under 5 years, 37 days at 5–9 years, or 41 days at 10+ years, including 8 bank holidays), multiply by 7.5 hours per day (or 7.2 hours in NHS Scotland), then multiply by your WTE ratio (contracted weekly hours ÷ 37.5, or ÷ 36.0 in Scotland). Divide the resulting hours pot by your normal shift length if you work 11.5-hour or 12-hour shifts.',
      },
      {
        question: 'How is NHS Scotland annual leave calculated under the 36-hour week?',
        answer:
          'In NHS Scotland, full-time staff work a 36.0-hour week (7.2 hours per standard day) while keeping the same 35, 37, and 41 day tiers (27/29/33 base days + 8 public holidays). That gives full-time hours pots of 252.0 hours (<5 years), 266.4 hours (5–9 years), and 295.2 hours (10+ years), with part-time staff scaled against 36.0 hours.',
      },
      {
        question: 'When does my extra NHS annual leave kick in at 5 or 10 years?',
        answer:
          'Under Agenda for Change Section 13, your increased entitlement starts from your 5-year or 10-year continuous service anniversary date, pro-rated for the remaining complete months or days of that leave year.',
      },
      {
        question: 'How does NHS annual leave work if I work part-time (e.g., 22.5 or 30 hours)?',
        answer:
          'Both your base annual leave AND your 8 Bank Holiday days are combined and multiplied by your WTE ratio (contracted hours ÷ 37.5, or ÷ 36 in Scotland). If a Bank Holiday falls on a day you would normally work and you take it off, you deduct those shift hours from your combined pot.',
      },
      {
        question: 'Does previous NHS service count towards my 5-year or 10-year leave jump?',
        answer:
          'Yes. Under Section 13, aggregate reckonable service across NHS employers normally counts towards the 5-year and 10-year annual leave thresholds even if there was a break in service—unlike continuous service rules for redundancy or maternity pay.',
      },
      {
        question: 'Do I accrue NHS annual leave while on maternity leave or sick leave?',
        answer:
          'Yes. Under NHS Terms and Conditions, contractual annual leave and bank holidays continue to accrue in full during both paid and unpaid maternity, adoption, or shared parental leave, as well as during sickness absence.',
      },
    ],
    relatedCalculators: [
      'nhs-bank-holiday-pay-calculator',
      'nhs-sick-pay-calculator',
      'nhs-maternity-pay-calculator',
      'nhs-pay-calculator',
    ],
    relatedGuides: ['nhs-pay-bands-explained'],
    officialSources: [
      {
        title: 'Section 13: Annual Leave and General Public Holidays',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/publications/tchandbook',
        description: 'Official AfC leave tiers and hours conversion formulas.',
      },
    ],
    lastUpdated: '2026-12-02',
  },
  {
    slug: 'nhs-sick-pay-calculator',
    title: 'NHS Sick Pay Calculator (2026/2027)',
    shortTitle: 'NHS Sick Pay Calculator',
    category: 'nhs-employment-calculators',
    iconName: 'HeartPulse',
    metaTitle: 'NHS Sick Pay Calculator 2026/27 | NHS Staff Calculator',
    metaDescription:
      'Estimate 2026/27 NHS Agenda for Change Section 14 Occupational Sick Pay (OSP) full-pay and half-pay months, plus Statutory Sick Pay interaction.',
    shortDescription:
      'Calculate Section 14 Occupational Sick Pay full-pay and half-pay months by NHS service length, plus SSP interaction.',
    intro:
      'Check how many months of full pay and half pay you qualify for under NHS Agenda for Change Section 14 Occupational Sick Pay (OSP) and estimate your absence income.',
    howToUse: [
      'Select your length of continuous NHS service band (from Year 1 up to 5+ years of service).',
      'Enter your actual annual gross salary (including regular pensionable allowances) and planned sickness absence duration in weeks.',
      'Review how many weeks are paid at Full Pay, Half Pay + SSP (capped at full normal pay), and Statutory Sick Pay only.',
    ],
    howItWorks: [
      'Maps your service band to Agenda for Change Section 14 OSP allowances: 1 month full + 2 months half (Year 1), 2+2 months (Year 2), 4+4 months (Year 3), 5+5 months (Years 4–5), and 6+6 months (After 5 years).',
      'Converts full-pay and half-pay months into calendar weeks, then adds Statutory Sick Pay (2026/27 default £123.25/week) during half-pay weeks—capping the combined weekly payment at 100% of your normal weekly pay in line with Section 14.4.',
    ],
    payrollContext:
      'Under Agenda for Change Section 14.4, when you receive Half Pay alongside Statutory Sick Pay (SSP), the combined weekly total cannot exceed your normal full weekly pay.',
    example: {
      scenarioTitle: 'Band 5 Staff Nurse (Year 3 of Service) on 20-Week Absence',
      inputsSummary: ['Salary: £34,592', 'Service: During 3rd Year (4m Full + 4m Half)', 'Absence: 20 weeks'],
      outputsSummary: [
        { label: 'Full Pay Allowance', value: '4 Months (£2,882.67/mo)' },
        { label: 'Half Pay + SSP Weekly', value: '£455.02 / wk' },
        { label: 'Estimated 20-Week Gross Pay', value: '£12,729.01' },
      ],
      explanation: 'The first ~17.3 weeks are paid at full salary (£663.41/wk), with remaining weeks paid at half pay plus SSP.',
    },
    referenceTable: {
      caption: 'NHS Agenda for Change Section 14 Occupational Sick Pay Tiers',
      headers: ['Length of NHS Service', 'Full Pay Allowance', 'Half Pay Allowance', 'Total Paid OSP Period'],
      rows: [
        ['During 1st year of service', '1 Month', '2 Months', '3 Months'],
        ['During 2nd year of service', '2 Months', '2 Months', '4 Months'],
        ['During 3rd year of service', '4 Months', '4 Months', '8 Months'],
        ['During 4th & 5th years', '5 Months', '5 Months', '10 Months'],
        ['After 5 years of service', '6 Months', '6 Months', '12 Months'],
      ],
    },
    assumptions: [
      'Assumes full Section 14 OSP allowance is available with zero prior sickness absences in the rolling 12-month lookback period.',
      'Uses the 2026/27 Statutory Sick Pay weekly reference (£123.25/wk) unless adjusted in the inputs.',
    ],
    limitations: [
      'Any sick leave taken during the preceding 12 months is deducted from your remaining OSP allowance under Section 14 rolling rules.',
      'Does not model special injury allowance, phased return-to-work pay top-ups, or Trust discretion to extend sick pay.',
    ],
    faqs: [
      {
        question: 'Does NHS sick pay include unsocial hours enhancements?',
        answer:
          'Yes for eligible staff: under Section 14, sickness absence pay is normally based on what you would have received had you been at work (including regular unsocial hours enhancements), subject to AfC pay-band rules and Trust reference periods.',
      },
      {
        question: 'How does the rolling 12-month NHS sick pay calculation work?',
        answer:
          'Every day you are off sick, HR counts backwards 12 months from the first day of your current absence. Any paid sickness days already used in that 12-month window are subtracted from your full-pay and half-pay allowances.',
      },
      {
        question: 'Do NHS Pension deductions continue while on half sick pay?',
        answer:
          'Yes. You pay your normal NHS Pension percentage on the actual sick pay you receive during full pay and half pay, while your employer continues funding based on assumed unreduced pay so your 1/54th CARE pension accrual is protected during paid sick leave.',
      },
    ],
    relatedCalculators: [
      'nhs-maternity-pay-calculator',
      'nhs-annual-leave-calculator',
      'nhs-pay-calculator',
      'nhs-tax-calculator',
    ],
    relatedGuides: ['nhs-pay-bands-explained'],
    officialSources: [
      {
        title: 'Section 14: Sickness Absence (Occupational Sick Pay)',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/publications/tchandbook',
        description: 'Official Section 14 OSP service tiers and rolling 12-month rules.',
      },
    ],
    lastUpdated: '2026-12-02',
  },
  {
    slug: 'nhs-maternity-pay-calculator',
    title: 'NHS Maternity Pay Calculator 2026/2027',
    shortTitle: 'NHS Maternity Pay Calculator',
    category: 'nhs-employment-calculators',
    iconName: 'Baby',
    metaTitle: 'NHS Maternity Pay Calculator 2026/2027 – Estimate Your Pay',
    metaDescription:
      'Use our NHS Maternity Pay Calculator 2026/2027 to estimate maternity pay during leave. Explore NHS occupational maternity pay and statutory entitlements.',
    shortDescription:
      'Week-by-week 52-week maternity schedule modelling 8 weeks Full Pay, 18 weeks Half Pay + £194.32 SMP, 13 weeks SMP, and 9- or 12-month gross averages.',
    intro:
      'Use our free NHS Maternity Pay Calculator to estimate your 2026/2027 maternity pay across 52 weeks—covering NHS Occupational Maternity Pay (OMP) and £194.32/week Statutory Maternity Pay (SMP).',
    calculatorSectionHeading: 'Calculate Your NHS Maternity Pay',
    calculatorSectionDescription:
      'Enter your average annual gross NHS earnings and confirm your service length below using this maternity pay calculator NHS staff use to estimate weekly and monthly maternity leave pay.',
    howToUseHeading: 'How to Use the NHS Maternity Pay Calculator',
    howToUse: [
      'Enter your Average Annual Gross NHS Earnings (usually based on your normal pay during the 8-week qualifying reference period prior to the 15th week before your expected week of childbirth, including regular enhancements where eligible).',
      'Tick whether you have 12+ months continuous NHS service to model NHS Occupational Maternity Pay (OMP) eligibility under Section 15 of the NHS Terms and Conditions of Service Handbook.',
      'Tick whether you have 26+ weeks with your current Trust to model Statutory Maternity Pay (SMP) eligibility, then review your 52-week timeline along with average monthly gross figures over 9 months and 12 months.',
    ],
    referenceTableHeading: 'NHS Maternity Pay Schedule 2026/2027 (OMP vs SMP)',
    referenceTableIntro: [
      'Planning maternity leave starts with separating NHS Occupational Maternity Pay (OMP)—a contractual benefit under Section 15 of the NHS Terms and Conditions of Service Handbook—from Statutory Maternity Pay (SMP), a UK statutory entitlement administered under HMRC and GOV.UK rules.',
      'Whether you work as an NHS nurse, midwife, doctor, healthcare assistant, or administrative employee in England, Scotland, Wales, or Northern Ireland, the table below compares the standard 2026/2027 weekly payment schedule for staff eligible for both OMP and SMP against statutory SMP alone:',
    ],
    referenceTable: {
      caption: '2026/2027 NHS Occupational Maternity Pay (OMP) vs Statutory SMP Schedule',
      headers: ['Maternity Period', 'NHS OMP + SMP (12m+ Service)', 'Statutory SMP Only (<12m Service)'],
      rows: [
        ['Weeks 1 – 6', '100% Full Pay (incl. SMP)', '90% of Average Weekly Earnings'],
        ['Weeks 7 – 8', '100% Full Pay (incl. SMP)', '£194.32/wk (or 90% if lower)'],
        ['Weeks 9 – 26', '50% Half Pay + £194.32/wk SMP (capped at Full Pay)', '£194.32/wk (or 90% if lower)'],
        ['Weeks 27 – 39', '£194.32/wk SMP Only (or 90% if lower)', '£194.32/wk (or 90% if lower)'],
        ['Weeks 40 – 52', 'Unpaid Additional Maternity Leave', 'Unpaid Additional Maternity Leave'],
      ],
    },
    referenceTableLink: {
      label: 'Estimate your normal take-home pay and tax deductions in our NHS Pay Calculator',
      href: '/nhs-pay-calculator/',
    },
    takeHomeSectionHeading: 'Understanding NHS Maternity Pay Entitlements',
    takeHomeParagraphs: [
      'An NHS Maternity Pay Calculator is designed to help expectant NHS employees—including nurses, midwives, doctors, allied health professionals, healthcare assistants, and hospital administrative staff—estimate their gross maternity income before leave begins. Because NHS maternity pay steps down in stages across a 52-week leave period, projecting each phase early helps you plan household budgets, childcare transitions, and return-to-work dates.',
      'This maternity pay NHS calculator distinguishes between NHS contractual Occupational Maternity Pay (for eligible staff with 12+ months of continuous NHS service who intend to return to NHS employment) and Statutory Maternity Pay (for eligible employees meeting the 26-week Trust service and 2026/2027 £129.00/week Lower Earnings Limit rules). While Agenda for Change Section 15 principles apply across England, Scotland, Wales, and Northern Ireland, Trust payroll processes and medical/dental contract schedules can differ locally.',
    ],
    example: {
      scenarioTitle: 'Band 6 Nurse (£42,170) Eligible for Both NHS OMP and SMP (2026/2027)',
      inputsSummary: [
        'Average Annual Gross Earnings: £42,170 (£808.74/wk)',
        '12+ Months Continuous NHS Service: Yes (OMP Eligible)',
        '26+ Weeks with Current Trust: Yes (SMP Eligible)',
      ],
      outputsSummary: [
        { label: 'Weeks 1–8 (Full Pay incl. SMP)', value: '£808.74 / wk' },
        { label: 'Weeks 9–26 (Half Pay + £194.32 SMP)', value: '£598.69 / wk' },
        { label: 'Weeks 27–39 (SMP Only)', value: '£194.32 / wk' },
        { label: 'Weeks 40–52 (Unpaid Leave)', value: '£0.00 / wk' },
        { label: 'Total 39-Week Paid Gross Pay', value: '£19,772.50' },
        { label: 'Indicative Monthly Gross (Over 9 Months)', value: '£2,196.94 / mo' },
        { label: 'Indicative Monthly Gross (Over 12 Months / 52 Wks)', value: '£1,647.71 / mo' },
      ],
      explanation:
        'Illustrative gross estimate only (not an official NHS payroll quotation). Half pay (£404.37/wk) plus £194.32 SMP equals £598.69/wk—below full pay (£808.74/wk), so both are paid in full during Weeks 9–26 before PAYE Income Tax, National Insurance, and NHS Pension deductions.',
    },
    editorialSections: [
      {
        heading: 'NHS Occupational Maternity Pay',
        paragraphs: [
          'Under Section 15 of the NHS Terms and Conditions of Service Handbook (covering Agenda for Change staff across England, Scotland, Wales, and Northern Ireland, with parallel provisions in NHS medical and dental contracts), employees who meet qualifying criteria and intend to return to NHS work receive enhanced NHS Occupational Maternity Pay (OMP) alongside statutory payments.',
          'Where full contractual eligibility applies, the standard 52-week maternity pay and leave structure works in four stages: Weeks 1 to 8 are paid at full pay (less any Statutory Maternity Pay or Maternity Allowance receivable); Weeks 9 to 26 are paid at half of full pay plus any SMP or Maternity Allowance receivable, provided the combined weekly total never exceeds full pay; Weeks 27 to 39 are paid at SMP or Maternity Allowance where eligible; and Weeks 40 to 52 are unpaid additional maternity leave.',
          'Not every NHS employee automatically qualifies for OMP. You generally need at least 12 months of continuous service with one or more NHS employers at the beginning of the 11th week before your expected week of childbirth, must follow contractual notice procedures, and must intend to return to work with the same or another NHS employer for at least 3 months after maternity leave (otherwise the Trust may reclaim the occupational element paid above statutory SMP). Always distinguish contractual pay eligibility from statutory maternity leave, and confirm employer-specific rules with your Trust HR team.',
        ],
        links: [
          { label: 'Check leave accrual during maternity in the NHS Annual Leave Calculator', href: '/nhs-annual-leave-calculator/' },
          { label: 'Compare absence entitlements in the NHS Sick Pay Calculator', href: '/nhs-sick-pay-calculator/' },
        ],
      },
      {
        heading: 'Statutory Maternity Pay (SMP) for NHS Employees',
        paragraphs: [
          'Statutory Maternity Pay (SMP) is a UK-wide legal entitlement (with mirrored administration in Northern Ireland) separate from NHS contractual OMP. To qualify for SMP in 2026/2027, you must have been continuously employed by the same NHS Trust or employer for at least 26 weeks continuing into the qualifying week (the 15th week before your expected week of childbirth), earn on average at least the Lower Earnings Limit of £129.00 per week, and supply the required notice and MAT B1 certificate.',
          'SMP is payable for up to 39 weeks. Under official 2026/2027 GOV.UK rates, the first 6 weeks are paid at 90% of your average weekly earnings before tax, and the remaining 33 weeks are paid at £194.32 per week or 90% of your average weekly earnings, whichever is lower. SMP counts as taxable earnings, meaning PAYE Income Tax and Employee Class 1 National Insurance are deducted in the normal way (alongside NHS Pension contributions where applicable).',
          'Because SMP depends on 26 weeks with your current Trust whereas NHS OMP looks at 12 months continuous service across NHS employers, an employee who recently changed Trusts might qualify for OMP without qualifying for SMP (and may claim Maternity Allowance instead), or vice versa.',
        ],
      },
      {
        heading: 'NHS Maternity Pay Spread Over 12 Months',
        paragraphs: [
          'Many expectant staff search for an NHS maternity pay calculator spread over 12 months because standard weekly entitlements drop sharply after Week 26 and fall to £0 during Weeks 40 to 52. Spreading maternity pay over 12 months means smoothing your paid maternity entitlement into more even monthly instalments across a full 52-week year rather than receiving higher income in the first six months and unpaid months at the end.',
          'Under paragraph 15.22 of the NHS Terms and Conditions of Service Handbook, occupational maternity pay may, by prior agreement with the employer, be paid in a different way—for example, a combination of full pay and half pay or a fixed amount spread equally over the maternity leave period. Crucially, prior employer agreement is required and not every NHS Trust offers identical payroll averaging options; where agreed, it alters when payments are distributed rather than creating extra total entitlement or turning 39 paid weeks into 12 months of paid maternity leave.',
          'In the results panel above, this calculator automatically provides an indicative 12-month monthly gross average ("Over 52 weeks") by dividing your Total 39-Week Paid Maternity Gross by 12. It does not model Trust-specific payroll averaging formulas (such as averaging OMP alone while paying SMP separately) or month-by-month tax smoothing.',
        ],
      },
      {
        heading: 'NHS Maternity Pay Spread Over 9 Months',
        paragraphs: [
          'Similarly, staff planning to return after 39 weeks often look for an NHS maternity pay calculator spread over 9 months to see how an even monthly income looks across the paid maternity window. In our results above, the "Average Monthly Gross (Over 9 Months)" figure divides your total 39-week gross maternity pay by 9 to show a smoothed monthly benchmark.',
          'As with a 12-month schedule, there is no automatic NHS-wide entitlement to receive maternity pay in nine equal monthly instalments. Any fixed or averaged 9-month distribution relies on prior agreement with your NHS employer and payroll department under paragraph 15.22, and does not change the underlying distinction between up to 52 weeks of statutory maternity leave and up to 39 weeks of paid statutory/occupational maternity pay.',
        ],
      },
      {
        heading: 'NHS Maternity Leave and Payment Periods',
        paragraphs: [
          'It is important not to confuse maternity leave length with maternity pay duration. Eligible NHS employees may take up to 52 weeks of statutory maternity leave (26 weeks Ordinary Maternity Leave plus 26 weeks Additional Maternity Leave), regardless of whether they qualify for OMP or SMP.',
          'Statutory Maternity Pay runs for up to 39 weeks where eligible, and NHS Occupational Maternity Pay enhances Weeks 1 to 26 of that 39-week period for staff meeting the 12-month NHS service and return-to-work rules. The final 13 weeks (Weeks 40 to 52) are normally unpaid additional leave unless you use accrued annual leave, Keep in Touch (KIT) days, or an agreed payroll spreading arrangement.',
        ],
        subsections: [
          {
            heading: 'NHS Maternity Pay Eligibility',
            paragraphs: [
              'Eligibility can vary depending on whether you work in England, Scotland, Wales, or Northern Ireland, whether you are employed on Agenda for Change or Medical and Dental terms, and whether you moved between NHS employers during pregnancy. Because statutory SMP tests continuous service with one employer while Agenda for Change OMP recognises continuous service across NHS employers, always verify your reckonable start date and qualifying week with your Trust HR and payroll teams.',
            ],
          },
        ],
        links: [
          { label: 'Check partner leave in our NHS Paternity Pay Calculator', href: '/nhs-paternity-pay-calculator/' },
          { label: 'Convert annual, monthly & hourly pay in the NHS Salary Calculator', href: '/nhs-salary-calculator/' },
        ],
      },
      {
        heading: 'Understanding Your Maternity Pay Results',
        paragraphs: [
          'Your calculator results present your Total 39-Week Paid Maternity Gross, your derived Average Weekly Earnings (annual gross ÷ 52.1429), your indicative Average Monthly Gross (Over 9 Months) and Over 52 weeks (12-month average), plus a stage-by-stage weekly breakdown for Weeks 1–8, Weeks 9–26, Weeks 27–39, and Weeks 40–52 unpaid leave. When 12+ months continuous NHS service is unticked, the breakdown adjusts automatically to model statutory SMP-only (or flags when neither OMP nor SMP applies).',
          'This calculator provides an illustrative estimate of NHS maternity pay based on the information entered and the assumptions stated. Your actual entitlement may depend on your employment history, average weekly earnings, NHS contractual terms, statutory eligibility and employer policies. Confirm your individual maternity pay entitlement with your NHS employer or payroll department.',
        ],
        links: [
          { label: 'Estimate tax bands in our NHS Tax Calculator', href: '/nhs-tax-calculator/' },
          { label: 'Review 2015 CARE pension accrual in the NHS Pension Calculator', href: '/nhs-pension-calculator/' },
          { label: 'Read our 2026/2027 NHS Pay Bands Explained Guide', href: '/blog/nhs-pay-bands-explained/' },
        ],
      },
    ],
    howItWorksHeading: 'How Does the NHS Maternity Pay Calculator Work?',
    howItWorks: [
      'First, the NHS maternity pay calculation divides your entered annual gross earnings by 52.1429 weeks to establish indicative Average Weekly Earnings (AWE). When both 12+ months continuous NHS service (OMP) and 26+ weeks with your current Trust (SMP) apply and AWE meets the 2026/2027 £129.00/week Lower Earnings Limit, Weeks 1–8 pay 100% AWE (inclusive of SMP—never double-counted on top of full pay), Weeks 9–26 pay 50% AWE plus £194.32/week SMP (capped at 100% AWE), Weeks 27–39 pay £194.32/week SMP (or 90% AWE if lower), and Weeks 40–52 pay £0.00.',
      'If you have under 12 months continuous NHS service but satisfy the 26-week Trust and £129.00/week Lower Earnings Limit tests, the calculator models statutory SMP-only: 6 weeks at 90% AWE followed by 33 weeks at £194.32/week (or 90% AWE if lower). It then sums all 39 paid weeks to output Total 39-Week Paid Maternity Gross and divides that figure by 9 and 12 to show indicative monthly gross averages over 9 months and 52 weeks.',
    ],
    payrollContext:
      'For the 2026/2027 tax year, the GOV.UK Statutory Maternity Pay (SMP) standard weekly rate is £194.32 (or 90% of average weekly earnings if lower), and the Lower Earnings Limit for SMP qualification is £129.00 per week.',
    assumptions: [
      'Assumes you intend to return to NHS employment (with the same or another NHS employer) for at least 3 months after maternity leave to retain the occupational OMP element.',
      'Calculates gross maternity pay before PAYE Income Tax, Employee Class 1 National Insurance, NHS Pension contributions, and any Student Loan deductions.',
      'Uses the official 2026/2027 SMP weekly rate of £194.32, Lower Earnings Limit of £129.00/week, and 52.1429 weeks per year conversion.',
    ],
    limitations: [
      'Does not automatically model bespoke Trust equal-monthly payroll averaging rules (where payroll may spread OMP only rather than combined OMP + SMP) or monthly PAYE tax refunds.',
      'Does not calculate Maternity Allowance (DWP), Keep in Touch (KIT) day pay, or annual leave and bank holidays accrued during maternity leave.',
      'Does not model net take-home pay deductions or pension arrears for unpaid Weeks 40–52.',
    ],
    conclusionSection: {
      heading: 'Planning Your NHS Maternity Leave Finances',
      paragraphs: [
        'Using this NHS Maternity Pay Calculator gives you a clear baseline of how weekly and monthly gross pay changes across a 52-week leave period—whether you stay on standard staged payments or explore spreading payments over 9 or 12 months. Before finalising your leave dates, request a personalised maternity pay schedule from your NHS Trust HR or payroll department and review how PAYE tax, National Insurance, and NHS Pension contributions affect your net monthly budget.',
      ],
      links: [
        { label: 'Model net take-home pay in our NHS Pay Calculator', href: '/nhs-pay-calculator/' },
        { label: 'Explore NHS Pension tiers in our NHS Pension Contribution Calculator', href: '/nhs-pension-contribution-calculator/' },
      ],
    },
    faqHeading: 'Frequently Asked Questions',
    faqs: [
      {
        question: 'How does an NHS Maternity Pay Calculator work?',
        answer:
          'Enter your average annual gross NHS earnings and indicate whether you have 12+ months continuous NHS service (for OMP) and 26+ weeks with your current Trust (for SMP). The calculator derives your weekly earnings, maps Weeks 1–8, Weeks 9–26, Weeks 27–39, and unpaid Weeks 40–52 using 2026/2027 rates, and displays your 39-week gross total alongside 9-month and 12-month monthly averages.',
      },
      {
        question: 'How much maternity pay do NHS employees receive?',
        answer:
          'Under Section 15 of the NHS Terms and Conditions of Service Handbook, eligible staff who have 12+ months continuous NHS service and intend to return to NHS work receive 8 weeks at full pay (inclusive of SMP), 18 weeks at half pay plus £194.32/week SMP (capped at full pay), 13 weeks at £194.32/week SMP (for 2026/2027), and 13 weeks unpaid leave.',
      },
      {
        question: 'How long do NHS employees receive full maternity pay?',
        answer:
          'Eligible NHS staff receive full pay for the first 8 weeks of maternity leave under NHS Occupational Maternity Pay—inclusive of any Statutory Maternity Pay or Maternity Allowance receivable—followed by 18 weeks of half pay plus SMP.',
      },
      {
        question: 'What is the difference between NHS occupational maternity pay and SMP?',
        answer:
          'Statutory Maternity Pay (SMP) is a legal UK entitlement paid for up to 39 weeks (6 weeks at 90% of average weekly earnings plus 33 weeks at £194.32/week in 2026/2027) if you have 26 weeks with one employer and earn at least £129.00/week. NHS Occupational Maternity Pay (OMP) is an enhanced contractual scheme requiring 12 months continuous NHS service and a 3-month return-to-work commitment.',
      },
      {
        question: 'Can I spread NHS maternity pay over 12 months?',
        answer:
          'Under paragraph 15.22 of the NHS Terms and Conditions of Service Handbook, occupational maternity pay may be paid in an alternative way—such as a fixed amount spread equally across 12 months—only by prior agreement with your NHS employer. Spreading payments smooths monthly cash flow across 52 weeks rather than increasing total entitlement.',
      },
      {
        question: 'Can I spread NHS maternity pay over 9 months?',
        answer:
          'Some NHS Trusts allow staff to average occupational maternity pay over the 39 paid weeks (roughly 9 months) on prior request to payroll under paragraph 15.22. It is not an automatic national entitlement, so check your local Trust maternity policy before submitting a request.',
      },
      {
        question: 'Does NHS maternity pay continue for 12 months?',
        answer:
          'Standard maternity leave can last up to 52 weeks (12 months), but statutory and occupational maternity payments only cover up to 39 weeks; Weeks 40 to 52 are normally unpaid unless you take accrued annual leave or have an agreed 12-month payment-spreading arrangement with payroll.',
      },
      {
        question: 'How many weeks of maternity leave and SMP can NHS employees take?',
        answer:
          'Eligible NHS employees can take up to 52 weeks of maternity leave (26 weeks Ordinary Maternity Leave and 26 weeks Additional Maternity Leave), while Statutory Maternity Pay is paid for up to 39 weeks where qualifying criteria are met.',
      },
      {
        question: 'Do all NHS employees qualify for occupational maternity pay?',
        answer:
          'No. To qualify for Agenda for Change OMP, you normally need 12 months of continuous service with one or more NHS employers at the start of the 11th week before your expected week of childbirth, must give the required notice, and must intend to return to NHS work for at least 3 months.',
      },
      {
        question: 'What happens if I do not qualify for NHS occupational maternity pay?',
        answer:
          'If you have under 12 months continuous NHS service, you do not receive OMP, but you may still qualify for 39 weeks of Statutory Maternity Pay (SMP) if you have 26 weeks service with your current Trust by the qualifying week and earn at least £129.00/week—or Maternity Allowance via Jobcentre Plus if you do not meet SMP rules.',
      },
      {
        question: 'Is NHS maternity pay subject to tax, National Insurance, and pension deductions?',
        answer:
          'Yes. Both NHS Occupational Maternity Pay and Statutory Maternity Pay are taxable earnings subject to PAYE Income Tax and Class 1 National Insurance. If you are in the NHS Pension Scheme, during paid leave (Weeks 1–39) you pay contributions only on actual pay received while your employer funds accrual based on your normal unreduced pay.',
      },
      {
        question: 'What happens if I do not return to work after maternity leave?',
        answer:
          'Under Section 15, if you do not return to work for the same or another NHS employer for at least 3 months after maternity leave, your Trust can normally require you to repay the occupational maternity pay received above Statutory Maternity Pay (unless exceptional/local provisions apply). You always keep SMP.',
      },
      {
        question: 'What are the Statutory Maternity Pay rates for 2026/2027?',
        answer:
          'For 2026/2027, GOV.UK Statutory Maternity Pay is 90% of average weekly earnings for the first 6 weeks, followed by £194.32 per week (or 90% of average weekly earnings, whichever is lower) for the remaining 33 weeks, with a Lower Earnings Limit of £129.00 per week.',
      },
    ],
    relatedCalculators: [
      'nhs-pay-calculator',
      'nhs-salary-calculator',
      'nhs-pension-calculator',
      'nhs-sick-pay-calculator',
    ],
    relatedGuides: ['nhs-pay-bands-explained', 'nhs-pension-contributions-explained'],
    officialSources: [
      {
        title: 'NHS Employers – NHS Terms and Conditions of Service Handbook',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/publications/tchandbook',
        description: 'Official Section 15 Occupational Maternity Pay qualifying rules, payment stages, and paragraph 15.22 spreading provisions.',
      },
      {
        title: 'NHS Business Services Authority (NHSBSA)',
        publisher: 'NHSBSA',
        url: 'https://www.nhsbsa.nhs.uk/',
        description: 'Official NHS Pensions and workforce guidance during paid and unpaid maternity leave.',
      },
      {
        title: 'Statutory Maternity Pay and Leave',
        publisher: 'GOV.UK',
        url: 'https://www.gov.uk/maternity-pay-leave',
        description: 'Official eligibility rules for 52 weeks maternity leave and 39 weeks SMP.',
      },
      {
        title: 'Rates and Thresholds for Employers 2026 to 2027',
        publisher: 'GOV.UK / HMRC',
        url: 'https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027',
        description: 'Official 2026/2027 £194.32/week SMP rate and £129.00/week Lower Earnings Limit.',
      },
      {
        title: 'Statutory Maternity Pay Tables 2026',
        publisher: 'GOV.UK / HMRC',
        url: 'https://www.gov.uk/government/publications/statutory-maternity-pay-table-of-dates-for-employee-entitlement/statutory-maternity-pay-tables-2026',
        description: 'Official qualifying week and due-date calculation tables for 2026.',
      },
    ],
    lastUpdated: '2026-12-02',
  },
  {
    slug: 'nhs-paternity-pay-calculator',
    title: 'NHS Paternity Pay Calculator (2026/2027)',
    shortTitle: 'NHS Paternity Pay Calculator',
    category: 'nhs-employment-calculators',
    iconName: 'Users',
    metaTitle: 'NHS Paternity Pay Calculator | NHS Staff Calculator',
    metaDescription:
      'Calculate 2026/27 NHS Occupational Paternity Pay (2 weeks full pay) or Statutory Paternity Pay (£194.32/wk) under Agenda for Change Section 15 rules.',
    shortDescription:
      'Check eligibility for 2 weeks NHS Full Pay paternity leave versus 2026/27 Statutory Paternity Pay (£194.32/wk).',
    intro:
      'Estimate your 2026/2027 NHS paternity leave pay—comparing NHS Occupational Paternity Pay (full pay) against Statutory Paternity Pay (£194.32/week).',
    howToUse: [
      'Enter your annual gross NHS salary (including regular pensionable enhancements where applicable) and choose 1 week or 2 weeks of leave.',
      'Select whether you have at least 12 months continuous NHS service (for NHS Occupational Paternity Pay) and 26 weeks with your current Trust (for SPP).',
      'Compare your full-pay entitlement against the 2026/27 Statutory Paternity Pay baseline (£194.32/week).',
    ],
    howItWorks: [
      'Checks Agenda for Change Section 15 qualifying criteria: employees with 12+ months continuous NHS service earn 2 weeks at 100% full average weekly pay (inclusive of SPP).',
      'Employees under 12 months NHS service who meet the 26-week Trust and £129/week Lower Earnings Limit rules receive Statutory Paternity Pay at £194.32/week (or 90% of average weekly earnings if lower).',
    ],
    payrollContext:
      'Under Agenda for Change Section 15, eligible partners with 12 months continuous NHS service receive two weeks of Occupational Paternity Leave at full pay (inclusive of SPP) rather than dropping to £194.32/week.',
    example: {
      scenarioTitle: 'Band 5 Nurse (£34,592) Taking 2 Weeks NHS Paternity Leave',
      inputsSummary: ['Salary: £34,592', 'Leave: 2 Weeks', '12+ Months NHS Service: Yes'],
      outputsSummary: [
        { label: 'Occupational Weekly Rate (Full Pay)', value: '£663.41 / wk' },
        { label: 'Total 2-Week Gross Pay', value: '£1,326.82' },
        { label: 'Statutory SPP Comparison (if <12m)', value: '£388.64 (2 × £194.32)' },
      ],
      explanation: 'Having 12 months NHS service lifts 2-week paternity pay from £388.64 statutory minimum to £1,326.82 full pay.',
    },
    referenceTable: {
      caption: '2026/27 NHS Paternity Pay Comparison by Qualifying Service',
      headers: ['Leave Tier', 'Qualifying Service', 'Weekly Gross Rate', '2-Week Band 5 Example (£34,592)'],
      rows: [
        ['NHS Occupational Paternity Pay', '12+ months continuous NHS', '100% Full Weekly Pay', '£1,326.82 gross'],
        ['Statutory Paternity Pay (SPP)', '26+ weeks Trust (≥ £129/wk)', '£194.32/wk (or 90% AWE)', '£388.64 gross'],
      ],
    },
    assumptions: [
      'Based on Agenda for Change Section 15 new parent provisions and 2026/27 GOV.UK £194.32/week SPP rates.',
      'Earnings are assumed to exceed the £129.00/week Lower Earnings Limit.',
    ],
    limitations: [
      'Shared Parental Leave (ShPL) transfers and Neonatal Care Leave rules are not modelled in this 1–2 week paternity tool.',
      'Does not calculate net take-home tax/NI deductions on your weekly pay.',
    ],
    faqs: [
      {
        question: 'Can NHS paternity leave be split into two separate 1-week blocks?',
        answer:
          'Following UK statutory paternity leave updates, employees can normally take their 2 weeks of paternity leave either as one 2-week block or two separate 1-week blocks within 52 weeks of birth or placement.',
      },
      {
        question: 'Do I qualify for NHS full-pay paternity leave if I recently moved Trusts?',
        answer:
          'If you moved between NHS Trusts without a break in service and have 12+ months continuous NHS service by the expected week of childbirth, Section 15 Occupational Paternity Pay normally carries across under continuous NHS service rules.',
      },
      {
        question: 'Can I take Shared Parental Leave on top of NHS paternity leave?',
        answer:
          'Yes. If the mother or primary adopter curtails their maternity/adoption leave, eligible partners can access NHS Occupational Shared Parental Pay under Section 15 on similar enhanced terms.',
      },
    ],
    relatedCalculators: [
      'nhs-maternity-pay-calculator',
      'nhs-annual-leave-calculator',
      'nhs-pay-calculator',
      'nhs-tax-calculator',
    ],
    relatedGuides: ['nhs-pay-bands-explained'],
    officialSources: [
      {
        title: 'Statutory Paternity Pay and Leave 2026/27',
        publisher: 'GOV.UK',
        url: 'https://www.gov.uk/paternity-pay-leave/pay',
        description: 'Official 2026/27 £194.32/week SPP threshold and flexibility rules.',
      },
    ],
    lastUpdated: '2026-12-02',
  },
  {
    slug: 'nhs-redundancy-pay-calculator',
    title: 'NHS Redundancy Pay Calculator 2026/2027',
    shortTitle: 'NHS Redundancy Pay Calculator',
    category: 'nhs-employment-calculators',
    iconName: 'ShieldAlert',
    metaTitle: 'NHS Redundancy Pay Calculator 2026/2027 | Estimate Your Pay',
    metaDescription:
      'Use our NHS Redundancy Pay Calculator 2026/2027 to estimate potential redundancy pay. Explore NHS service rules, eligibility and £30,000 tax treatment.',
    shortDescription:
      'Section 16 contractual redundancy calculator applying the 24-month cap, £23,000 floor, £80,000 ceiling, and £30,000 HMRC tax exemption.',
    intro:
      'Use our free NHS Redundancy Pay Calculator to estimate Section 16 contractual redundancy pay for 2026/2027—covering reckonable service, £23,000–£80,000 bounds, and HMRC tax-free rules.',
    calculatorSectionHeading: 'Calculate Your NHS Redundancy Pay',
    calculatorSectionDescription:
      'Enter your actual annual basic salary and complete years of reckonable NHS service below to calculate NHS redundancy pay using our 2026/2027 England Section 16 estimator.',
    howToUseHeading: 'How to Use This Redundancy Pay Calculator',
    howToUse: [
      'Enter your Actual Annual Basic Salary in pounds (or your actual part-time basic salary before deductions; see the part-time note below regarding pro-rata thresholds).',
      'Enter your total Complete Years of Reckonable NHS Service (whole completed years only—at least 2 complete years are required to qualify, up to a 24-year maximum).',
      'Review your Estimated Contractual Redundancy Pay alongside the £30,000 HMRC tax-free portion and any taxable balance above £30,000.',
    ],
    referenceTableHeading: 'NHS Redundancy Pay Rules for 2026/2027',
    referenceTableIntro: [
      'This redundancy pay calculator NHS staff use is modelled on Section 16 of the NHS Terms and Conditions of Service Handbook for Agenda for Change staff in England. Because NHS employment terms are devolved across England, Scotland, Wales, and Northern Ireland, arrangements in Scotland (which operates separate health board "no compulsory redundancy" policies), Wales, and Northern Ireland can differ—always verify the handbook or circular applicable to your Trust or Health Board.',
      'Under Section 16 (England), eligible staff receive one month of reference pay per complete year of reckonable NHS service up to 24 months, subject to the salary bounds and HMRC tax exemptions summarised below:',
    ],
    referenceTable: {
      caption: 'NHS Agenda for Change Section 16 Redundancy Bounds & HMRC Tax Treatment (2026/2027)',
      headers: ['Rule Component', 'AfC Section 16 / HMRC Threshold', 'Payroll Effect'],
      rows: [
        ['Minimum Qualifying Service', '2 complete years (104 weeks)', 'Continuous NHS service required to qualify'],
        ['Service Multiplier', '1 month pay per complete year', 'Capped at a maximum of 24 months pay'],
        ['Earnings Floor (Full-Time)', '£23,000 (pro-rated if part-time under AfC)', 'Reference pay under £23k lifted to £23k'],
        ['Earnings Ceiling (Full-Time)', '£80,000 (pro-rated if part-time under AfC)', 'Reference pay above £80k capped at £80k'],
        ['HMRC Tax-Free Exemption', 'First £30,000', 'Income Tax & NI free; excess subject to Income Tax'],
      ],
    },
    referenceTableLink: {
      label: 'Check your regular net salary and tax deductions in our NHS Pay Calculator',
      href: '/nhs-pay-calculator/',
    },
    takeHomeSectionHeading: 'Understanding NHS Contractual Redundancy Pay',
    takeHomeParagraphs: [
      'An NHS Redundancy Pay Calculator helps Agenda for Change employees estimate what a contractual redundancy lump sum might look like before formal HR figures are issued. Unlike UK statutory redundancy pay—which uses age multipliers, caps weekly pay at a lower statutory limit, and caps service at 20 years—NHS contractual redundancy under Section 16 pays one month’s pay per complete year of reckonable service up to 24 years.',
      'Your salary and NHS service history both determine the result, and previous redundancy or severance payouts can reduce the reckonable years available for a new claim. Because local allowances, weekly pay definitions, notice pay, and pension options vary by case, treat every output from a redundancy pay NHS calculator as an illustrative estimate rather than a guaranteed payment.',
    ],
    example: {
      scenarioTitle: 'Band 7 Manager (£51,930) with 12 Complete Years NHS Service',
      inputsSummary: ['Actual Annual Basic Salary: £51,930', 'Complete Years of Reckonable Service: 12'],
      outputsSummary: [
        { label: 'Reference Salary (within £23k–£80k)', value: '£51,930.00' },
        { label: 'Months of Pay Counted', value: '12 months' },
        { label: 'Tax-Free Compensation (First £30,000)', value: '£30,000.00' },
        { label: 'Taxable Portion Above £30,000', value: '£21,930.00' },
        { label: 'Total Gross Redundancy Payout', value: '£51,930.00' },
      ],
      explanation:
        'Illustrative estimate using 1/12th of £51,930 (£4,327.50/month) × 12 complete years = £51,930.00 gross. Under HMRC termination rules, the first £30,000 is normally tax-free while the remaining £21,930 is subject to Income Tax at your marginal rate (with no Employee Class 1 National Insurance on genuine redundancy compensation).',
    },
    editorialSections: [
      {
        heading: 'How NHS Redundancy Pay Is Calculated',
        paragraphs: [
          'Under Section 16 of the NHS Terms and Conditions of Service Handbook (England), contractual redundancy compensation is based on your complete years of reckonable NHS service multiplied by a month’s pay, after applying the £23,000 floor and £80,000 ceiling. Statutory redundancy pay is normally included within—not paid on top of—your NHS contractual redundancy payment.',
        ],
        subsections: [
          {
            heading: 'NHS Reckonable Service',
            paragraphs: [
              'Reckonable service is the number of complete years of continuous or aggregated NHS service that count towards the 1-month-per-year payout multiplier, up to a maximum of 24 years (24 months’ pay). Part-years are not rounded up—only complete years are counted.',
              'Importantly, any NHS service already counted towards an earlier redundancy or severance payment cannot normally be counted again towards a future redundancy payout, and breaks in NHS employment can affect how earlier service is treated depending on Section 16 rules.',
            ],
          },
          {
            heading: 'NHS Continuous Service',
            paragraphs: [
              'Continuous service determines whether you meet the minimum qualifying threshold of at least 2 years (104 weeks) of continuous NHS employment by the date your employment ends. You can hold 2+ years of continuous service to qualify while having a different reckonable service figure if part of your earlier career was previously paid out under severance terms.',
            ],
          },
          {
            heading: 'How Monthly Pay Is Calculated',
            paragraphs: [
              'Under NHS Employers Section 16 guidance for England, a month’s pay is defined as whichever is more beneficial to the employee: one-twelfth (1/12) of annual salary at the date of termination, or 4.35 times a week’s pay, subject to the £23,000 minimum floor and £80,000 maximum cap. This calculator models the 1/12th annual basic salary method (reference salary ÷ 12 × complete years), so HR calculations using 4.35 × weekly pay (or including eligible regular shift allowances) may differ slightly.',
            ],
          },
        ],
        links: [
          { label: 'Convert annual, monthly & hourly rates in our NHS Salary Calculator', href: '/nhs-salary-calculator/' },
          { label: 'Estimate marginal Income Tax bands in our NHS Tax Calculator', href: '/nhs-tax-calculator/' },
        ],
      },
      {
        heading: 'NHS Redundancy Pay Eligibility',
        paragraphs: [
          'To qualify for NHS contractual redundancy pay under Section 16 (England), you must normally be employed under Agenda for Change terms, be dismissed by reason of redundancy, and have at least 2 complete years (104 weeks) of continuous NHS service. Eligibility also depends on not unreasonably refusing an offer of suitable alternative NHS employment.',
          'Take-up of another NHS role shortly before or within 4 weeks of termination can forfeit redundancy entitlement under Section 16, and higher-paid staff may also face separate public-sector recovery rules if returning to NHS work. Remember too that statutory redundancy pay (GOV.UK) uses separate age-banded week multipliers capped at 20 years and the statutory weekly pay limit, whereas NHS contractual redundancy replaces that with the 1-month-per-year framework where eligible.',
        ],
        links: [
          { label: 'Explore NHS Pension options in our NHS Pension Calculator', href: '/nhs-pension-calculator/' },
          { label: 'Check Section 13 leave balances in the NHS Annual Leave Calculator', href: '/nhs-annual-leave-calculator/' },
        ],
      },
      {
        heading: 'NHS Redundancy Pay for Part-Time Employees',
        paragraphs: [
          'If you work part-time in the NHS, your contractual redundancy payout is based on your actual part-time salary at the termination date, while your years of service count in full years just like full-time colleagues (they are not reduced because you work fewer hours).',
          'Under Agenda for Change Section 16 (England), both the £23,000 earnings floor and the £80,000 earnings ceiling are pro-rated proportionally according to your contracted hours compared with full-time hours (Whole Time Equivalent). Note that this calculator applies the standard £23,000 floor and £80,000 cap directly to whatever annual salary figure you enter without asking for WTE hours—so part-time staff earning under £23,000 (or above a pro-rated £80,000 cap) should ask HR for a pro-rated calculation.',
        ],
      },
      {
        heading: 'Understanding Your Redundancy Pay Results',
        paragraphs: [
          'The results panel reports your Estimated Contractual Redundancy Pay (reference salary ÷ 12 × complete years up to 24), the Reference Salary after applying the £23,000 floor or £80,000 ceiling, the number of Months of Pay Counted, the Tax-Free Compensation (up to £30,000), and any Taxable Portion Above £30,000. It automatically flags if fewer than 2 complete years are entered or if the £23,000 floor or £80,000 cap was triggered.',
          'This calculator provides an illustrative estimate only, based on standard Agenda for Change Section 16 (England) assumptions and the figures you enter. It is not official NHS Employers, HR, or tax advice. Always verify your reckonable service date, notice pay (PILON), pension implications, and final redundancy quotation with your NHS Trust HR or payroll department.',
        ],
        links: [
          { label: 'Read our 2026/2027 NHS Pay Bands Explained Guide', href: '/blog/nhs-pay-bands-explained/' },
        ],
      },
    ],
    howItWorksHeading: 'How the Section 16 Calculation Works',
    howItWorks: [
      'First, the calculator checks the 2-complete-year qualifying test (any fractional years are rounded down to complete years, and values under 2 return £0). Next, it constrains your entered annual basic salary between the £23,000 floor and £80,000 ceiling to establish your effective reference salary.',
      'It then multiplies one month of effective reference salary (reference salary ÷ 12) by your complete years of service up to a cap of 24 months’ pay. Finally, it splits the total gross payout into the £30,000 HMRC tax-free termination allowance and any excess above £30,000 subject to marginal Income Tax.',
    ],
    payrollContext:
      'Unlike UK statutory redundancy which caps weekly pay and scales by age, NHS Section 16 contractual redundancy in England pays one full month of reference pay per complete year of reckonable service up to 24 months (incorporating any statutory entitlement).',
    assumptions: [
      'Models NHS Agenda for Change Section 16 contractual redundancy terms for England using 1/12th of annual basic salary per complete year of service.',
      'Assumes 2+ complete years of continuous reckonable NHS service with no prior redundancy or severance deductions against those years.',
      'Treats the full calculated lump sum as genuine redundancy compensation (separate from Payment in Lieu of Notice, which is taxable as earnings).',
    ],
    limitations: [
      'Does not pro-rate the £23,000 floor or £80,000 ceiling by Whole Time Equivalent (WTE) for part-time staff—apply HR pro-rata checks if your salary triggers either bound.',
      'Does not calculate the alternative Section 16 rule of 4.35 × weekly pay, regular allowances included in termination pay, or devolved Scotland/Wales/NI severance differences.',
      'Does not model Mutually Agreed Resignation Schemes (MARS), notice pay (PILON), pension strain costs, or early NHS Pension access at age 55+.',
    ],
    conclusionSection: {
      heading: 'Planning Ahead After an NHS Redundancy Estimate',
      paragraphs: [
        'Using this redundancy pay NHS calculator gives you a clear starting estimate of your gross Section 16 lump sum and how the £30,000 tax-free threshold applies. Before making financial or career decisions, request an official written redundancy illustration from your NHS Trust HR and payroll team confirming your exact reckonable service, weekly vs monthly pay comparison, notice terms, and any NHS Pension options.',
      ],
      links: [
        { label: 'Compare take-home pay in our NHS Pay Calculator', href: '/nhs-pay-calculator/' },
        { label: 'Review retirement benefits in our NHS Pension Calculator', href: '/nhs-pension-calculator/' },
      ],
    },
    faqHeading: 'NHS Redundancy Pay Calculator FAQs',
    faqs: [
      {
        question: 'How do I calculate NHS redundancy pay?',
        answer:
          'Under Agenda for Change Section 16 (England), multiply one month’s reference pay (subject to a £23,000 floor and £80,000 cap, pro-rated for part-time staff) by your complete years of reckonable NHS service, up to a maximum of 24 months. Enter your salary and complete years in the calculator above for an instant estimate.',
      },
      {
        question: 'How many years of NHS service count towards redundancy pay?',
        answer:
          'You need at least 2 complete years (104 weeks) of continuous NHS service to qualify for contractual redundancy pay, and a maximum of 24 complete years of reckonable service can be counted (giving a maximum of 24 months’ pay).',
      },
      {
        question: 'What is the difference between continuous service and reckonable service?',
        answer:
          'Continuous service measures uninterrupted NHS employment used to test the 2-year minimum qualifying period, whereas reckonable service counts the complete years eligible for the payout multiplier—excluding any years previously compensated by an earlier redundancy or severance payment.',
      },
      {
        question: 'Is NHS redundancy pay based on monthly or weekly salary?',
        answer:
          'Under Section 16 (England), a month’s pay is whichever is greater: 1/12th of annual salary at termination or 4.35 times a week’s pay. This calculator uses the 1/12th annual salary method, while your Trust payroll checks both during formal redundancy calculations.',
      },
      {
        question: 'Does part-time NHS employment affect redundancy pay?',
        answer:
          'Yes. Part-time staff still count whole years of service in full, but the monthly payout is based on actual part-time salary, and under Section 16 the £23,000 floor and £80,000 cap are pro-rated by contracted hours. Check with HR if your part-time salary sits near either boundary.',
      },
      {
        question: 'Can previous NHS employment count towards redundancy pay?',
        answer:
          'Previous service with another NHS employer can often count towards reckonable service under Section 16 rules provided any break in service is within permitted limits and you did not already receive a redundancy or severance payout for that period.',
      },
      {
        question: 'Is NHS contractual redundancy pay different from statutory redundancy pay?',
        answer:
          'Yes. UK statutory redundancy pay uses age factors (0.5, 1, or 1.5 weeks per year), caps weekly pay at a statutory limit, and caps service at 20 years. NHS contractual redundancy pays 1 month per complete year up to 24 years and includes your statutory entitlement within that total.',
      },
      {
        question: 'Is the NHS Redundancy Pay Calculator result exact?',
        answer:
          'No—it is an illustrative estimate. Final Trust figures can differ due to 4.35 × weekly pay comparisons, part-time pro-rata floor/cap checks, included allowances, previous severance deductions, Payment in Lieu of Notice (PILON), and exact termination dates.',
      },
      {
        question: 'Does this calculator apply to every UK NHS employee?',
        answer:
          'No. The Section 16 model here reflects Agenda for Change terms in England. NHS Scotland applies a separate "no compulsory redundancy" framework with distinct severance policies, and Wales, Northern Ireland, and Medical and Dental contracts can follow modified arrangements.',
      },
      {
        question: 'Can a previous redundancy payment affect my NHS redundancy entitlement?',
        answer:
          'Yes. Under NHS Section 16 rules, any years of NHS service that already formed part of an earlier redundancy or severance payment cannot be counted again as reckonable service—and taking another NHS job within 4 weeks of termination can forfeit or claw back entitlement.',
      },
    ],
    relatedCalculators: [
      'nhs-tax-calculator',
      'nhs-pension-calculator',
      'nhs-pay-calculator',
      'nhs-annual-leave-calculator',
    ],
    relatedGuides: ['nhs-pay-bands-explained', 'nhs-pension-contributions-explained'],
    officialSources: [
      {
        title: 'NHS Employers – NHS Terms and Conditions of Service Handbook (Section 16)',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/publications/tchandbook',
        description: 'Official Section 16 redundancy qualifying service, £23k floor, £80k ceiling, 24-month cap, and reckonable service rules.',
      },
      {
        title: 'Redundancy: Your Rights',
        publisher: 'GOV.UK',
        url: 'https://www.gov.uk/redundancy-your-rights',
        description: 'Official UK statutory redundancy rights, notice periods, and suitable alternative employment guidance.',
      },
      {
        title: 'Calculate Your Statutory Redundancy Pay',
        publisher: 'GOV.UK',
        url: 'https://www.gov.uk/calculate-your-redundancy-pay',
        description: 'UK statutory redundancy baseline for comparing statutory entitlement against NHS contractual terms.',
      },
      {
        title: 'Tax on Termination & Redundancy Payments',
        publisher: 'GOV.UK / HMRC',
        url: 'https://www.gov.uk/termination-payments-and-tax-when-you-leave-a-job',
        description: 'HMRC £30,000 tax-free redundancy exemption rules and PILON tax treatment.',
      },
    ],
    lastUpdated: '2026-12-02',
  },
];
