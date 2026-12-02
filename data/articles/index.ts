import type { BlogArticle } from '@/types/seo';

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'nhs-pay-bands-explained',
    title: 'NHS Pay Bands Explained (2026/2027): Agenda for Change Across the UK',
    metaTitle: 'NHS Pay Bands Explained 2026/27 | NHS Staff Calculator',
    metaDescription:
      'Complete 2026/2027 guide to NHS Agenda for Change pay bands 2 to 9 across England, Scotland, Wales, and Northern Ireland, including pay progression and London HCAS.',
    excerpt:
      'How NHS Agenda for Change pay bands work in 2026/2027, pay step progression timelines, London Weighting (HCAS), and key differences across UK nations.',
    publishedDate: '2026-04-06',
    lastUpdated: '2026-12-02',
    readTime: '7 min read',
    categoryLabel: 'NHS Pay & Progression',
    authorNote:
      'Prepared by the NHS Staff Calculator Editorial Team for informational guidance only. This article is not official NHS Employers or payroll advice.',
    featuredImage: {
      src: '/images/guides/nhs-pay-bands-explained-2026-2027.jpg',
      alt: 'NHS stethoscope beside a salary progression chart illustrating 2026/2027 Agenda for Change pay bands in a UK hospital setting',
      width: 1376,
      height: 768,
      caption: '2026/2027 NHS Agenda for Change pay bands cover staff across England, Scotland, Wales, and Northern Ireland.',
    },
    intro:
      'Whether you are applying for your first NHS role, moving into a specialist Band 6 post, or comparing pay across UK nations, understanding Agenda for Change (AfC) pay bands helps you plan your career and verify your payslip.',
    sections: [
      {
        id: 'what-is-afc',
        heading: 'What Is the NHS Agenda for Change Pay System?',
        paragraphs: [
          'Agenda for Change is the national pay and terms framework covering the majority of non-medical NHS staff across the UK, including nurses, midwives, paramedics, allied health professionals, healthcare assistants, scientists, and administrative teams. Doctors and dentists are paid under separate Medical and Dental contracts.',
          'Jobs are evaluated using the NHS Job Evaluation Scheme and assigned to a pay band from Band 2 through to Band 9 (Band 1 is closed to new entrants). Each band contains structured pay points—typically Entry, Intermediate, and Top—that staff progress through after completing set years of reckonable experience and meeting appraisal requirements.',
        ],
      },
      {
        id: 'england-2026-2027-scales',
        heading: '2026/2027 Agenda for Change Pay Scales (England & Scotland Comparison)',
        paragraphs: [
          'For 2026/2027 (effective 1 April 2026), NHS England implemented a 3.3% consolidated uplift across Agenda for Change pay points based on a 37.5-hour standard week. NHS Scotland operates a separate STAC framework featuring distinct pay points and a reduced 36-hour standard working week.',
        ],
        table: {
          caption: '2026/2027 NHS Agenda for Change Entry & Top Salaries (Basic Full-Time)',
          headers: ['Pay Band', 'England Entry (37.5h)', 'England Top (37.5h)', 'Scotland Entry (36h)', 'Scotland Top (36h)'],
          rows: [
            ['Band 2', '£25,272', '£25,272', '£26,696', '£28,988'],
            ['Band 3', '£25,760', '£27,476', '£29,103', '£31,409'],
            ['Band 4', '£28,392', '£31,157', '£31,537', '£34,303'],
            ['Band 5', '£32,073', '£39,043', '£34,544', '£43,039'],
            ['Band 6', '£39,959', '£48,117', '£43,231', '£52,679'],
            ['Band 7', '£49,387', '£56,515', '£52,845', '£61,466'],
            ['Band 8a', '£57,528', '£64,750', '£65,125', '£70,303'],
            ['Band 8b', '£66,582', '£77,368', '£76,888', '£82,251'],
            ['Band 9', '£112,782', '£129,783', '£127,521', '£133,044'],
          ],
        },
      },
      {
        id: 'london-hcas',
        heading: 'High Cost Area Supplements (London Weighting)',
        paragraphs: [
          'Staff working in eligible NHS Trusts in and around London receive a High Cost Area Supplement (HCAS) on top of basic pay. For 2026/2027, Inner London pays 20% of basic salary (minimum £5,794, maximum £8,746), Outer London pays 15% (minimum £4,870, maximum £6,137), and the London Fringe pays 5% (minimum £1,346, maximum £2,270).',
          'HCAS is pensionable and subject to Income Tax and National Insurance, but it is excluded when calculating Section 2 unsocial hours enhancements or Section 3 overtime rates.',
        ],
      },
    ],
    exampleBox: {
      title: 'Example: Newly Qualified Band 5 Nurse in Inner London (2026/27)',
      summary: 'A full-time Band 5 nurse on the England Entry Point (£32,073) working in an Inner London Trust.',
      steps: [
        'Basic annual salary (37.5h/week): £32,073.00',
        'Inner London HCAS (20% of £32,073, within £5,794–£8,746 caps): £6,414.60',
        'Total gross pensionable salary before unsocial hours: £38,487.60',
      ],
    },
    relatedCalculators: ['nhs-band-calculator', 'nhs-pay-calculator', 'nhs-salary-calculator'],
    relatedCategory: 'nhs-pay-calculators',
    relatedArticles: [
      'how-to-calculate-nhs-take-home-pay-after-tax',
      'nhs-pension-contributions-explained',
      'nhs-unsocial-hours-pay-explained',
    ],
    officialSources: [
      {
        title: 'NHS Terms and Conditions of Service Handbook',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/publications/tchandbook',
      },
      {
        title: 'NHS Scotland Agenda for Change Pay Circulars',
        publisher: 'NHS Scotland Publications',
        url: 'https://www.publications.scot.nhs.uk/',
      },
    ],
  },
  {
    slug: 'nhs-pension-contributions-explained',
    title: 'NHS Pension Contributions Explained (2026/2027): Tiers, Tax Relief & Take-Home Pay',
    metaTitle: 'NHS Pension Contributions 2026/27 | NHS Staff Calculator',
    metaDescription:
      'Learn how 2026/2027 NHS Pension Scheme contribution tiers work in England, Wales, Scotland, and Northern Ireland, plus Net Pay tax relief and 1/54th CARE accrual.',
    excerpt:
      'A practical breakdown of 2026/2027 NHSBSA and SPPA pension brackets, why part-time staff pay on actual earnings, and how tax relief lowers your net cost.',
    publishedDate: '2026-04-06',
    lastUpdated: '2026-12-02',
    readTime: '6 min read',
    categoryLabel: 'NHS Pensions',
    authorNote:
      'Prepared by the NHS Staff Calculator Editorial Team for informational guidance only. This article does not constitute regulated financial or pension advice.',
    featuredImage: {
      src: '/images/guides/nhs-pension-contributions-explained-2026-2027.jpg',
      alt: 'Wooden retirement savings bank next to a medical stethoscope on a bright desk representing NHS Pension Scheme planning',
      width: 1376,
      height: 768,
      caption: 'NHS Pension Scheme contributions receive automatic Net Pay tax relief at your highest marginal Income Tax rate.',
    },
    intro:
      'The NHS Pension Scheme remains one of the most valuable workplace pensions in the UK, yet contribution tiers and "cliff-edge" thresholds often confuse staff when pay awards or unsocial hours push earnings into a higher tier.',
    sections: [
      {
        id: 'pension-tiers-2026-2027',
        heading: '2026/2027 NHS Pension Member Contribution Tiers',
        paragraphs: [
          'From 1 April 2026, England and Wales member contribution boundaries were uplifted in line with CPI (3.8%) so routine pay awards are less likely to push staff unexpectedly into a higher bracket. Scotland operates separate SPPA member contribution tiers under SPPA Circular 2026/03.',
          'Crucially, NHS pension tiers use a whole-salary approach: once your actual annual pensionable pay enters a tier, that percentage applies to all of your pensionable earnings—not just the slice above the threshold.',
        ],
        table: {
          caption: 'England & Wales NHS Pension Contribution Tiers (2026/2027)',
          headers: ['Actual Annual Pensionable Pay', 'Member Rate', 'Employer Rate'],
          rows: [
            ['Up to £13,259', '5.2%', '23.7%'],
            ['£13,260 to £28,854', '6.5%', '23.7%'],
            ['£28,855 to £35,155', '8.3%', '23.7%'],
            ['£35,156 to £52,778', '9.8%', '23.7%'],
            ['£52,779 to £67,668', '10.7%', '23.7%'],
            ['£67,669 and above', '12.5%', '23.7%'],
          ],
        },
      },
      {
        id: 'tax-relief-net-pay',
        heading: 'Why Your Net Cost Is Lower Than Your Headline Percentage',
        paragraphs: [
          'NHS Pension contributions are deducted via a Net Pay Arrangement before Income Tax is calculated. If you are a basic-rate taxpayer (20% in England, Wales, and Northern Ireland) paying 8.3% into your pension, each £100 contributed only reduces your take-home pay by £80 because you avoid £20 in Income Tax.',
          'For higher-rate taxpayers (40% in England/Wales/NI, or 42% in Scotland), the effective net cost is even lower—£60 or £58 per £100 contributed—though remember that pension contributions do not reduce Class 1 National Insurance or Student Loan repayments.',
        ],
      },
    ],
    exampleBox: {
      title: 'Example: Band 5 Top Point (£39,043) in England',
      summary: 'A full-time Band 5 clinician in England earning £39,043 pensionable pay in 2026/27.',
      steps: [
        'Tier matched (£35,156 – £52,778): 9.8% member contribution rate',
        'Annual gross pension deduction: £3,826.21 (£318.85/month)',
        'Income Tax saved at 20% Net Pay relief: £765.24/year (£63.77/month)',
        'True net take-home cost of pension: £3,060.97/year (£255.08/month)',
        '2015 CARE pension earned for the year (1/54th): £723.02/year for life in retirement',
      ],
    },
    relatedCalculators: [
      'nhs-pension-calculator',
      'nhs-pension-contribution-calculator',
      'nhs-pay-calculator',
      'nhs-salary-sacrifice-calculator',
    ],
    relatedCategory: 'nhs-pension-calculators',
    relatedArticles: [
      'calculate-nhs-take-home-pay-after-tax-and-pension',
      'nhs-pay-bands-explained',
      'nhs-unsocial-hours-pay-explained',
    ],
    officialSources: [
      {
        title: 'Cost of Being in the Scheme (Member Contributions)',
        publisher: 'NHS Business Services Authority (NHSBSA)',
        url: 'https://www.nhsbsa.nhs.uk/member-hub/cost-being-scheme',
      },
      {
        title: 'SPPA NHS Pension Scheme Scotland Contributions',
        publisher: 'Scottish Public Pensions Agency',
        url: 'https://pensions.gov.scot/nhs',
      },
    ],
  },
  {
    slug: 'nhs-unsocial-hours-pay-explained',
    title: 'NHS Unsocial Hours Pay Explained: Nights, Saturdays, Sundays & Bank Holidays',
    metaTitle: 'NHS Unsocial Hours Pay 2026/27 | NHS Staff Calculator',
    metaDescription:
      'How NHS Agenda for Change Section 2 unsocial hours enhancements work for night shifts, Saturdays, Sundays, and bank holidays across Bands 2 to 9.',
    excerpt:
      'Exact Section 2 enhancement percentages by pay band, what hours qualify as night shifts, and why HCAS is excluded from shift calculations.',
    publishedDate: '2026-04-06',
    lastUpdated: '2026-12-02',
    readTime: '6 min read',
    categoryLabel: 'Shifts & Enhancements',
    authorNote:
      'Prepared by the NHS Staff Calculator Editorial Team for informational guidance only. Always verify local Trust rostering interpretations with your payroll department.',
    featuredImage: {
      src: '/images/guides/nhs-unsocial-hours-pay-explained-2026-2027.jpg',
      alt: 'NHS nurse checking a digital staff roster tablet at a hospital ward desk during a night shift',
      width: 1376,
      height: 768,
      caption: 'Section 2 unsocial hours enhancements boost basic pay for qualifying night, weekend, and bank holiday shifts.',
    },
    intro:
      'For ward nurses, paramedics, radiographers, and healthcare support workers, unsocial hours enhancements can add hundreds of pounds to monthly take-home pay—and boost annual pensionable earnings.',
    sections: [
      {
        id: 'section-2-rates',
        heading: 'Agenda for Change Section 2 Enhancement Rates',
        paragraphs: [
          'Section 2 of the NHS Terms and Conditions Handbook sets percentage enhancements for standard contracted hours worked outside normal daytime Monday–Friday patterns. Night shifts cover hours between 8:00 pm and 6:00 am Monday to Friday, Saturdays cover midnight to midnight, and Sundays/Public Holidays cover midnight to midnight.',
        ],
        table: {
          caption: 'Section 2 Unsocial Hours Enhancement Rates by Band',
          headers: ['Pay Band', 'Weeknights (8pm–6am) & Saturdays', 'Sundays & Public Holidays'],
          rows: [
            ['Band 2', 'Time + 41% (1.41x)', 'Time + 83% (1.83x)'],
            ['Band 3', 'Time + 35% (1.35x)', 'Time + 69% (1.69x)'],
            ['Bands 4 to 9', 'Time + 30% (1.30x)', 'Time + 60% (1.60x)'],
          ],
        },
      },
      {
        id: 'key-rules',
        heading: 'Important Rules on Basic Pay, HCAS & Pensionability',
        paragraphs: [
          'First, Section 2 enhancements are calculated strictly on your basic hourly rate—London High Cost Area Supplements (HCAS) are excluded before multiplying. Second, unsocial hours enhancements on standard contracted hours are pensionable, meaning they count towards your 1/54th CARE pension accrual and can affect your pension contribution tier.',
        ],
      },
    ],
    exampleBox: {
      title: 'Example: Band 3 HCA Working 4 Night Shifts & 2 Sundays per Month',
      summary: 'England Band 3 Top Point (£27,476 -> £14.05/hour basic) in 2026/27.',
      steps: [
        '4 weekday night shifts (11.5h unsocial each = 46h) at +35%: 46 × £14.05 × 0.35 = £226.21 extra',
        '2 Sunday shifts (11.5h each = 23h) at +69%: 23 × £14.05 × 0.69 = £222.97 extra',
        'Total monthly unsocial hours enhancement: £449.18 gross',
      ],
    },
    relatedCalculators: [
      'nhs-unsocial-hours-calculator',
      'nhs-bank-holiday-pay-calculator',
      'nhs-overtime-calculator',
      'nhs-pay-calculator',
    ],
    relatedCategory: 'nhs-shift-calculators',
    relatedArticles: ['nhs-overtime-rates-explained', 'nhs-pay-bands-explained'],
    officialSources: [
      {
        title: 'Section 2: Maintaining Round-the-Clock Services (Unsocial Hours)',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/publications/tchandbook',
      },
    ],
  },
  {
    slug: 'nhs-overtime-rates-explained',
    title: 'NHS Overtime Rates Explained: Section 3 Rules, Part-Time Pay & TOIL',
    metaTitle: 'NHS Overtime Rates Guide 2026/27 | NHS Staff Calculator',
    metaDescription:
      'How NHS Agenda for Change Section 3 overtime works in 2026/27: 1.5x standard overtime, 2.0x public holiday overtime, part-time plain time rules, and Band 8b+ TOIL.',
    excerpt:
      'Understand when 1.5x or 2.0x NHS overtime applies, why part-time staff receive plain time up to 37.5h/36h, and how bank shifts differ from overtime.',
    publishedDate: '2026-04-06',
    lastUpdated: '2026-12-02',
    readTime: '5 min read',
    categoryLabel: 'Overtime & Bank Shifts',
    authorNote:
      'Prepared by the NHS Staff Calculator Editorial Team for informational guidance only. Local Trust bank rates can vary.',
    featuredImage: {
      src: '/images/guides/nhs-overtime-rates-explained-2026-2027.jpg',
      alt: 'NHS lanyard, clinician wristwatch, digital shift clock, and timesheet clipboard on a clinic desk',
      width: 1376,
      height: 768,
      caption: 'Section 3 overtime applies once weekly hours exceed full-time contractual hours (37.5h in E/W/NI or 36h in Scotland).',
    },
    intro:
      'Working extra shifts in the NHS can be remunerated either as Agenda for Change overtime, plain-time additional hours (for part-time staff), or separate NHS Bank shifts. Knowing which rule applies avoids surprises on payday.',
    sections: [
      {
        id: 'section-3-overtime',
        heading: 'Standard NHS Overtime Rules (Bands 2 to 8a)',
        paragraphs: [
          'Under Agenda for Change Section 3, staff in Bands 2 to 8a who work authorised hours above full-time weekly hours (37.5 hours in England, Wales, and Northern Ireland, or 36 hours in Scotland) are normally eligible for paid overtime—unless they elect to take Time Off in Lieu (TOIL).',
          'Standard overtime is paid at time-and-a-half (1.5x basic hourly rate), while overtime worked on general public holidays is paid at double time (2.0x basic hourly rate). Senior staff in Bands 8b to 9 are not eligible for paid overtime and receive TOIL instead.',
        ],
      },
      {
        id: 'part-time-vs-bank',
        heading: 'Part-Time Plain Time & NHS Bank Shifts',
        paragraphs: [
          'If you work part-time (for example, 30 hours per week), any extra hours you work up to the standard full-time threshold (37.5h, or 36h in Scotland) are paid at plain time (1.0x) plus any applicable unsocial hours enhancements, and those hours are pensionable. Only hours above full-time qualify for 1.5x overtime.',
          'By contrast, shifts booked through a Trust’s internal staff bank or NHS Professionals are usually paid at set bank hourly rates (plus 12.07% rolled-up holiday pay under Working Time Regulations where applicable) rather than contractual Section 3 overtime.',
        ],
      },
    ],
    exampleBox: {
      title: 'Example: Part-Time Band 5 Nurse (30h/week) Working 10 Extra Hours',
      summary: 'England Band 5 Intermediate Point (£34,592 -> £17.69/hour basic) in 2026/27.',
      steps: [
        'First 7.5 extra hours (bringing weekly total from 30h to 37.5h): 7.5 × £17.69 = £132.68 (plain time, pensionable)',
        'Remaining 2.5 extra hours (above 37.5h): 2.5 × £17.69 × 1.5 = £66.34 (overtime, non-pensionable)',
        'Total gross extra pay: £199.02',
      ],
    },
    relatedCalculators: [
      'nhs-overtime-calculator',
      'nhs-pay-calculator',
      'nhs-unsocial-hours-calculator',
      'nhs-bank-holiday-pay-calculator',
    ],
    relatedCategory: 'nhs-shift-calculators',
    relatedArticles: ['nhs-unsocial-hours-pay-explained', 'nhs-pay-bands-explained'],
    officialSources: [
      {
        title: 'Section 3: Overtime Payments',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/publications/tchandbook',
      },
    ],
  },
  {
    slug: 'how-to-calculate-nhs-take-home-pay-after-tax',
    title: 'How to Calculate My NHS Take-Home Pay After Tax (2026/2027 Guide)',
    metaTitle: 'How to Calculate NHS Pay After Tax | NHS Staff Calculator',
    metaDescription:
      'Step-by-step 2026/27 guide showing how to calculate NHS take-home pay after Income Tax, National Insurance, and Student Loans across England, Scotland, Wales, and NI.',
    excerpt:
      'Learn the exact 2026/2027 formula to turn your NHS Agenda for Change salary into net monthly take-home pay after UK/Scottish Income Tax, Class 1 NI, and Student Loans.',
    publishedDate: '2026-12-02',
    lastUpdated: '2026-12-02',
    readTime: '7 min read',
    categoryLabel: 'NHS Tax & Net Pay',
    authorNote:
      'Prepared by the NHS Staff Calculator Editorial Team for informational guidance only. Verify exact figures against your ESR payslip and HMRC tax code.',
    featuredImage: {
      src: '/images/guides/how-to-calculate-nhs-take-home-pay-after-tax-2026-2027.jpg',
      alt: 'Desk calculator showing tax rate keys beside a pencil and yellow notepad representing NHS take-home pay after tax calculations',
      width: 1376,
      height: 768,
      caption: 'Understanding PAYE Income Tax bands, Class 1 National Insurance thresholds, and your HMRC tax code is key to checking your NHS net payslip. (CC0 photo via StockSnap)',
    },
    intro:
      'If you have ever looked at your NHS payslip and asked, "How do I calculate my NHS take-home pay after tax?", the key is applying HMRC and NHS payroll rules in the exact order ESR uses. In 2026/2027, your net salary depends on your Agenda for Change gross pay, your HMRC tax code, your UK nation tax schedule, Class 1 National Insurance, and any Student Loan plan.',
    sections: [
      {
        id: 'gross-nhs-salary-components',
        heading: 'Step 1: Work Out Your Gross NHS Taxable Pay',
        paragraphs: [
          'Before deducting tax, add together every taxable element of your NHS pay for the year. This starts with your basic [NHS Agenda for Change pay band](/nhs-band-calculator/) salary (scaled to your contracted hours if you work part-time using our [NHS Salary Calculator](/nhs-salary-calculator/)), plus any London High Cost Area Supplement (HCAS), [Section 2 unsocial hours](/nhs-unsocial-hours-calculator/), and [Section 3 overtime](/nhs-overtime-calculator/).',
          'If you participate in an [NHS salary sacrifice scheme](/nhs-salary-sacrifice-calculator/) such as NHS Fleet Solutions or Cycle to Work, subtract that annual sacrifice amount first because it reduces your gross pay before Income Tax, Class 1 National Insurance, and Student Loan repayments are assessed.',
        ],
        links: [
          { label: 'Calculate Pro-Rata Gross Salary', href: '/nhs-salary-calculator/' },
          { label: 'Compare NHS Pay Bands 2–9', href: '/nhs-band-calculator/' },
        ],
      },
      {
        id: 'uk-vs-scottish-income-tax',
        heading: 'Step 2: Deduct 2026/2027 UK or Scottish Income Tax',
        paragraphs: [
          'Next, apply your HMRC tax code—typically 1257L in 2026/2027, which gives a standard £12,570 tax-free Personal Allowance. Note that if you contribute to the NHS Pension Scheme, your pension deduction is taken first under a Net Pay Arrangement before Income Tax is calculated—read our companion guide on [calculating NHS take-home pay after tax and pension contributions](/blog/calculate-nhs-take-home-pay-after-tax-and-pension/) for that exact step.',
          'For England, Wales, and Northern Ireland, taxable pay above £12,570 is taxed across three bands (20%, 40%, and 45%). For NHS Scotland staff, HMRC uses six Scottish Income Tax bands starting at 19% and stepping through 20%, 21%, 42%, 45%, and 48%. You can test any tax code directly inside our [NHS Tax Calculator](/nhs-tax-calculator/).',
        ],
        table: {
          caption: '2026/2027 UK Income Tax Bands (England, Wales & Northern Ireland — Tax Code 1257L)',
          headers: ['Tax Band', 'Annual Gross / Taxable Range (No Pension)', 'Tax Rate'],
          rows: [
            ['Personal Allowance', 'Up to £12,570', '0%'],
            ['Basic rate', '£12,571 to £50,270', '20%'],
            ['Higher rate', '£50,271 to £125,140', '40%'],
            ['Additional rate', 'Over £125,140', '45%'],
          ],
        },
        links: [
          { label: 'Open NHS Tax Calculator (UK & Scotland)', href: '/nhs-tax-calculator/' },
        ],
      },
      {
        id: 'ni-and-student-loans',
        heading: 'Step 3: Subtract Class 1 National Insurance & Student Loans',
        paragraphs: [
          'Once Income Tax is calculated, subtract Employee Class 1 National Insurance (Category A). In 2026/2027 across all four UK nations, you pay 0% on the first £12,570 (£1,048/month), 8% on gross NIable pay between £12,570 and £50,270, and 2% on earnings above £50,270. Check your exact NI slice with our [NHS National Insurance Calculator](/nhs-national-insurance-calculator/).',
          'If you have an outstanding Student Loan, repay 9% above your plan threshold—£26,900 (Plan 1), £29,385 (Plan 2), £33,795 (Plan 4 Scotland), or £25,000 (Plan 5)—plus 6% above £21,000 if you also hold a Postgraduate Loan. Model your loan repayments inside the [NHS Student Loan Calculator](/nhs-student-loan-calculator/) or run everything together on our main [NHS Pay Calculator](/nhs-pay-calculator/).',
        ],
        table: {
          caption: '2026/2027 Estimated NHS Take-Home Pay After Tax, NI & Pension (England, 1257L, No Student Loan)',
          headers: ['NHS Band & Point', 'Gross Basic Pay', 'With Active Pension (Net/mo)', 'Without Pension Opt-Out (Net/mo)'],
          rows: [
            ['Band 5 Entry Point', '£32,073', '£2,040.21 / mo', '£2,217.68 / mo'],
            ['Band 5 Top Point', '£39,043', '£2,380.80 / mo', '£2,616.56 / mo'],
            ['Band 6 Entry Point', '£39,959', '£2,429.78 / mo', '£2,677.67 / mo'],
            ['Band 6 Top Point', '£48,117', '£2,865.96 / mo', '£3,180.32 / mo'],
            ['Band 7 Entry Point', '£49,387', '£2,933.86 / mo', '£3,256.52 / mo'],
          ],
        },
        links: [
          { label: 'Calculate Full NHS Take-Home Pay', href: '/nhs-pay-calculator/' },
          { label: 'Check NHS National Insurance', href: '/nhs-national-insurance-calculator/' },
          { label: 'Check Student Loan Deductions', href: '/nhs-student-loan-calculator/' },
        ],
      },
    ],
    exampleBox: {
      title: 'Example: Calculating Band 5 Entry Take-Home Pay After Tax (England 2026/27, Opted Out of Pension)',
      summary: 'A full-time Band 5 nurse on £32,073 in England with tax code 1257L, no pension deduction, and no Student Loan.',
      steps: [
        'Gross annual basic pay (Band 5 Entry, 37.5h/wk): £32,073.00 (£2,672.75/month)',
        'Taxable pay above £12,570 Personal Allowance: £32,073.00 − £12,570.00 = £19,503.00',
        'Income Tax (20% basic rate on £19,503.00): £3,900.60/year (£325.05/month)',
        'Class 1 National Insurance (8% on £32,073 − £12,570): £1,560.24/year (£130.02/month)',
        'Net annual take-home pay after tax & NI: £26,612.16/year (£2,217.68/month)',
      ],
    },
    relatedCalculators: [
      'nhs-pay-calculator',
      'nhs-tax-calculator',
      'nhs-national-insurance-calculator',
      'nhs-student-loan-calculator',
    ],
    relatedCategory: 'nhs-tax-calculators',
    relatedArticles: [
      'calculate-nhs-take-home-pay-after-tax-and-pension',
      'nhs-pay-bands-explained',
      'nhs-pension-contributions-explained',
    ],
    officialSources: [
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
      {
        title: 'NHS Employers – 2026/27 Pay Scales',
        publisher: 'NHS Employers',
        url: 'https://www.nhsemployers.org/articles/pay-scales-202627',
      },
    ],
  },
  {
    slug: 'calculate-nhs-take-home-pay-after-tax-and-pension',
    title: 'How Do I Calculate My NHS Take-Home Pay After Tax and Pension Contributions?',
    metaTitle: 'NHS Pay After Tax & Pension Guide | NHS Staff Calculator',
    metaDescription:
      'Step-by-step 2026/27 guide explaining how to calculate NHS take-home pay after tax and pension contributions using Net Pay tax relief, NHSBSA/SPPA tiers, and Class 1 NI.',
    excerpt:
      'See the exact payroll sequence for calculating NHS net pay after 2026/27 NHS Pension tiers, Net Pay Income Tax relief, Class 1 NI, and Student Loans.',
    publishedDate: '2026-12-02',
    lastUpdated: '2026-12-02',
    readTime: '7 min read',
    categoryLabel: 'NHS Pay & Pensions',
    authorNote:
      'Prepared by the NHS Staff Calculator Editorial Team for informational guidance only. This article does not constitute regulated financial or pension advice.',
    featuredImage: {
      src: '/images/guides/nhs-take-home-pay-after-tax-and-pension-2026-2027.jpg',
      alt: 'Blue medical stethoscope beside a silver laptop representing an NHS clinician calculating take-home pay after tax and pension contributions',
      width: 1376,
      height: 768,
      caption: 'NHS Pension contributions are deducted before PAYE Income Tax under a Net Pay Arrangement, reducing your taxable income before 2026/27 tax bands apply. (CC0 photo via StockSnap)',
    },
    intro:
      'Most NHS staff are automatically enrolled in the 2015 CARE Pension Scheme, so calculating your true monthly payslip means deducting your pension tier before Income Tax—not after. Here is how to calculate your NHS take-home pay after tax and pension contributions accurately for the 2026/2027 tax year.',
    sections: [
      {
        id: 'payroll-deduction-order',
        heading: '1. Follow the Exact NHS Payroll Deduction Order',
        paragraphs: [
          'A common mistake when estimating an NHS payslip by hand is deducting Income Tax first and pension second. Under HMRC rules, the NHS Pension Scheme operates a Net Pay Arrangement: your pension percentage is subtracted from pensionable gross pay before Income Tax is calculated, giving you automatic tax relief at your highest marginal tax rate.',
          'However, NHS Pension contributions do not reduce your Class 1 National Insurance or Student Loan deductions. Only [NHS salary sacrifice schemes](/nhs-salary-sacrifice-calculator/) reduce NIable gross pay. Use our [NHS Pay Calculator](/nhs-pay-calculator/) to automate all four deductions together for England, Wales, Scotland, and Northern Ireland.',
        ],
        links: [
          { label: 'Run the All-in-One NHS Pay Calculator', href: '/nhs-pay-calculator/' },
          { label: 'Read Our After-Tax Pay Guide', href: '/blog/how-to-calculate-nhs-take-home-pay-after-tax/' },
        ],
      },
      {
        id: 'match-your-pension-tier',
        heading: '2. Match Your 2026/2027 NHS Pension Contribution Percentage',
        paragraphs: [
          'First, calculate your actual annual pensionable pay: pro-rata basic salary + London HCAS + regular [Section 2 unsocial hours](/nhs-unsocial-hours-calculator/) (excluding standard non-pensionable Section 3 overtime above full-time hours). Because brackets use actual pay rather than whole-time equivalent salary, part-time staff often sit in a lower tier—verify yours with our [NHS Pension Contribution Calculator](/nhs-pension-contribution-calculator/).',
          'For 2026/2027, England, Wales, and HSC Northern Ireland tiers range from 5.2% to 12.5%, while NHS Scotland SPPA tiers range from 5.7% to 12.7%. Multiply your pensionable pay by that single whole-salary tier rate, and check your long-term retirement build-up on our [NHS Pension Calculator](/nhs-pension-calculator/).',
        ],
        table: {
          caption: '2026/2027 NHS Pension Member Tiers — England/Wales (NHSBSA) vs Scotland (SPPA) Snapshot',
          headers: ['Nation / Scheme', 'Band 5 Entry Tier Rate', 'Band 5 Top Tier Rate', 'Band 6–7 Tier Rate', 'Employer Rate'],
          rows: [
            ['England & Wales (NHSBSA)', '8.3% (£32,073)', '9.8% (£39,043)', '9.8% (up to £52,778)', '23.7%'],
            ['Scotland (SPPA 36h)', '8.7% (£34,544)', '9.8% (£43,039)', '9.8%–11.2%', '22.5%'],
            ['Northern Ireland (HSC)', '8.3% (£32,073)', '9.8% (£39,043)', '9.8% (up to £52,778)', '23.2%'],
          ],
        },
        links: [
          { label: 'Find Your Pension Tier & Headroom', href: '/nhs-pension-contribution-calculator/' },
          { label: 'Estimate 2015 CARE Pension Accrual', href: '/nhs-pension-calculator/' },
          { label: 'Explore Pension Tiers Explained', href: '/blog/nhs-pension-contributions-explained/' },
        ],
      },
      {
        id: 'apply-tax-ni-and-loans',
        heading: '3. Subtract Income Tax (After Pension), Class 1 NI & Student Loans',
        paragraphs: [
          'Subtract your annual NHS Pension deduction from your gross pay to find your taxable income, then subtract your £12,570 Personal Allowance (on a 1257L code) and apply [UK or Scottish Income Tax bands](/nhs-tax-calculator/). For a basic-rate taxpayer (20%), pension tax relief immediately cuts your out-of-pocket pension cost by 20p in the pound; for a higher-rate taxpayer (40% or 42% in Scotland), it cuts the cost by 40p or 42p.',
          'Finally, calculate 8%/2% [Class 1 National Insurance](/nhs-national-insurance-calculator/) and any [Student Loan repayments](/nhs-student-loan-calculator/) on your gross NIable pay (before subtracting pension). Subtracting pension + Income Tax + National Insurance + Student Loans gives your exact annual and monthly NHS net take-home pay.',
        ],
        table: {
          caption: 'Band 5 Entry (£32,073) England vs Inner London (£38,487.60) vs Scotland (£34,544) — After Tax & Pension',
          headers: ['Scenario (2026/27, 1257L)', 'Pension Rate', 'Pension / yr', 'Income Tax / yr', 'Class 1 NI / yr', 'Net Take-Home / mo'],
          rows: [
            ['England Band 5 Entry (37.5h)', '8.3%', '£2,662.06', '£3,368.19', '£1,560.24', '£2,040.21 / mo'],
            ['England Band 5 + Plan 2 Loan', '8.3%', '£2,662.06', '£3,368.19', '£1,560.24', '£2,020.05 / mo'],
            ['Inner London Band 5 Entry (+20%)', '9.8%', '£3,771.78', '£4,429.16', '£2,073.41', '£2,351.10 / mo'],
            ['NHS Scotland Band 5 Entry (36h)', '8.7%', '£3,005.33', '£3,774.19', '£1,757.92', '£2,167.21 / mo'],
          ],
        },
        links: [
          { label: 'Open NHS Pay Calculator', href: '/nhs-pay-calculator/' },
          { label: 'Explore NHS Pay Bands Guide', href: '/blog/nhs-pay-bands-explained/' },
        ],
      },
    ],
    exampleBox: {
      title: 'Example: Band 5 Entry Nurse (£32,073) in England — Full Tax & Pension Calculation',
      summary: 'A full-time Band 5 nurse on £32,073 in England (Outside London, active NHS Pension, 1257L code, no Student Loan) for 2026/27.',
      steps: [
        '1. NHS Pension deduction (8.3% tier on £32,073): £2,662.06/year (£221.84/month) — earns £593.94/year CARE pension for life',
        '2. Taxable income after Net Pay pension relief: £32,073.00 − £2,662.06 = £29,410.94',
        '3. Income Tax (20% on £29,410.94 − £12,570.00 PA = £16,840.94): £3,368.19/year (£280.68/month) — saving £532.41 tax vs opting out',
        '4. Class 1 National Insurance (8% on £32,073.00 − £12,570.00): £1,560.24/year (£130.02/month)',
        '5. Net take-home pay after tax & pension: £24,482.51/year (£2,040.21/month)',
      ],
    },
    relatedCalculators: [
      'nhs-pay-calculator',
      'nhs-pension-calculator',
      'nhs-pension-contribution-calculator',
      'nhs-tax-calculator',
    ],
    relatedCategory: 'nhs-pay-calculators',
    relatedArticles: [
      'how-to-calculate-nhs-take-home-pay-after-tax',
      'nhs-pension-contributions-explained',
      'nhs-pay-bands-explained',
    ],
    officialSources: [
      {
        title: 'Cost of Being in the Scheme (Member Contributions)',
        publisher: 'NHS Business Services Authority (NHSBSA)',
        url: 'https://www.nhsbsa.nhs.uk/member-hub/cost-being-scheme',
      },
      {
        title: 'Income Tax Rates and Personal Allowances',
        publisher: 'GOV.UK / HMRC',
        url: 'https://www.gov.uk/income-tax-rates',
      },
      {
        title: 'SPPA NHS Pension Scheme Scotland Contributions',
        publisher: 'Scottish Public Pensions Agency',
        url: 'https://pensions.gov.scot/nhs',
      },
    ],
  },
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
