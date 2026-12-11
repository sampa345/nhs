import type { BlogArticle } from '@/types/seo';

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'nhs-pay-bands-explained',
    title: 'NHS Pay Bands Explained (2026/2027): Agenda for Change Across the UK',
    metaTitle: 'NHS Pay Bands Explained (2026/27) | UK AfC Salary Guide',
    metaDescription:
      'Explore 2026/27 NHS pay bands 2 to 9 across England, Scotland, Wales & NI. Compare Agenda for Change scales, pay step progression and London HCAS.',
    primaryKeyword: 'NHS pay bands',
    keywords: [
      'NHS pay bands',
      'NHS pay bands 2026/27',
      'Agenda for Change pay scales UK',
      'NHS Band 5 salary 2026/27',
      'NHS pay progression',
      'London HCAS',
    ],
    excerpt:
      'How NHS Agenda for Change pay bands work in 2026/2027, pay step progression timelines, London Weighting (HCAS), and key differences across UK nations.',
    publishedDate: '2026-04-06',
    lastUpdated: '2026-12-02',
    readTime: '7 min read',
    categoryLabel: 'NHS Pay & Progression',
    authorNote:
      'Prepared by the NHS Staff Calculator Editorial Team for informational guidance only. This article is not official NHS Employers or payroll advice.',
    featuredImage: {
      src: '/images/guides/nhs-pay-bands-explained-2026-2027.webp',
      alt: 'Green stethoscope, UK pound coins and a spiral notepad showing NHS pay band progression from Band 2 to Band 6 on a hospital counter',
      width: 1200,
      height: 670,
      caption: '2026/2027 NHS Agenda for Change pay bands cover staff across England, Scotland, Wales, and Northern Ireland.',
    },
    intro:
      'Understanding NHS pay bands is essential whether you are starting your first Band 2 or Band 5 role, stepping up to a specialist Band 6 or Band 7 post, or comparing Agenda for Change (AfC) salaries across England, Scotland, Wales, and Northern Ireland in 2026/2027.',
    sections: [
      {
        id: 'what-is-afc',
        heading: 'What Is the NHS Agenda for Change Pay System?',
        paragraphs: [
          'Agenda for Change is the national pay and terms framework covering the majority of non-medical NHS staff across the UK. You can check your exact starting and top salary point across all four UK nations with our [NHS Band Calculator](/nhs-band-calculator/).',
        ],
        subsections: [
          {
            id: 'which-staff-use-afc',
            heading: 'Which NHS Staff Roles Use Agenda for Change?',
            paragraphs: [
              'AfC applies to NHS nurses, midwives, paramedics, healthcare assistants (HCAs), allied health professionals, biomedical scientists, pharmacy technicians, and NHS administrative, clerical, and estates teams. Doctors and dentists are employed under separate Medical and Dental pay contracts rather than Agenda for Change.',
            ],
          },
          {
            id: 'pay-step-progression',
            heading: 'How Pay Step Progression Works Within Each Band',
            paragraphs: [
              'Jobs are evaluated using the NHS Job Evaluation Scheme and placed into a band from Band 2 to Band 9 (Band 1 is closed to new entrants). Each band contains structured pay points—typically Entry, Intermediate, and Top—that staff progress through after completing required years of reckonable experience and meeting annual appraisal standards. You can also test annual pay awards using our [NHS Pay Rise Calculator](/nhs-pay-rise-calculator/).',
            ],
          },
        ],
        links: [
          { label: 'Compare All NHS Pay Bands (2–9)', href: '/nhs-band-calculator/' },
          { label: 'Model Future NHS Pay Awards', href: '/nhs-pay-rise-calculator/' },
        ],
      },
      {
        id: 'england-2026-2027-scales',
        heading: '2026/2027 Agenda for Change Pay Scales (England & Scotland Comparison)',
        paragraphs: [
          'For 2026/2027 (effective 1 April 2026), NHS England implemented a 3.3% consolidated uplift across Agenda for Change pay points based on a 37.5-hour standard working week. NHS Scotland operates a separate STAC pay structure featuring higher basic salaries and a reduced 36-hour standard working week.',
        ],
        subsections: [
          {
            id: 'wales-ni-differences',
            heading: 'How England, Wales and Northern Ireland Compare to Scotland',
            paragraphs: [
              'Wales and Northern Ireland (HSC) follow the 37.5-hour full-time working week alongside England, though devolved pay circulars and local allowances can differ slightly. If you work part-time—such as 22.5 or 30 hours per week—scale any full-time salary to your contracted hours using the [NHS Salary Calculator](/nhs-salary-calculator/), or estimate monthly net pay after deductions in our [NHS take-home pay after tax guide](/blog/how-to-calculate-nhs-take-home-pay-after-tax/).',
            ],
          },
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
        links: [
          { label: 'Calculate Pro-Rata NHS Salary', href: '/nhs-salary-calculator/' },
        ],
      },
      {
        id: 'london-hcas',
        heading: 'High Cost Area Supplements (London Weighting)',
        paragraphs: [
          'NHS staff employed by eligible Trusts in and around London receive a High Cost Area Supplement (HCAS) on top of basic pay, subject to annual minimum and maximum cash caps.',
        ],
        subsections: [
          {
            id: 'hcas-zones-and-rules',
            heading: 'Inner London, Outer London & Fringe Rates (2026/2027)',
            paragraphs: [
              'For 2026/2027, Inner London pays 20% of basic salary (minimum £5,794, maximum £8,746), Outer London pays 15% (minimum £4,870, maximum £6,137), and the London Fringe pays 5% (minimum £1,346, maximum £2,270).',
              'HCAS is pensionable under the [NHS Pension Scheme](/blog/nhs-pension-contributions-explained/) and subject to Income Tax and Class 1 National Insurance, but it is excluded when calculating [Section 2 unsocial hours enhancements](/blog/nhs-unsocial-hours-pay-explained/) or [Section 3 overtime rates](/blog/nhs-overtime-rates-explained/). Estimate your complete payslip including HCAS with our [NHS Pay Calculator](/nhs-pay-calculator/).',
            ],
          },
        ],
        links: [
          { label: 'Estimate Take-Home Pay with HCAS', href: '/nhs-pay-calculator/' },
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
    faqs: [
      {
        question: 'What is the 2026/2027 NHS Band 5 starting salary in the UK?',
        answer:
          'For 2026/2027, the full-time Band 5 Entry Point basic salary is £32,073 in England (37.5 hours per week) and £34,544 in NHS Scotland (36 hours per week), before any London High Cost Area Supplement or unsocial hours enhancements.',
      },
      {
        question: 'Why are NHS Scotland pay bands higher than England?',
        answer:
          'NHS Scotland sets its own Agenda for Change pay scales under Scottish Government pay agreements and uses a 36-hour full-time working week rather than 37.5 hours, which gives Scotland higher basic pay rates and a higher hourly rate.',
      },
      {
        question: 'Does London Weighting (HCAS) count towards NHS pension and overtime?',
        answer:
          'Yes for pension and tax, no for shift enhancements or overtime. High Cost Area Supplements count towards your pensionable earnings, Income Tax, and National Insurance, but Section 2 unsocial hours and Section 3 overtime are calculated on basic hourly pay only.',
      },
      {
        question: 'Are NHS doctors and dentists paid on Agenda for Change bands?',
        answer:
          'No. NHS doctors, resident doctors, specialty doctors, consultants, and dentists are paid under separate national Medical and Dental contracts rather than Agenda for Change Bands 2 to 9.',
      },
    ],
    relatedCalculators: ['nhs-band-calculator', 'nhs-pay-calculator', 'nhs-salary-calculator', 'nhs-pay-rise-calculator'],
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
    metaTitle: 'NHS Pension Contributions 2026/27: UK Tiers & Tax Relief',
    metaDescription:
      'Compare 2026/27 NHS pension contributions across NHSBSA and SPPA tiers. Learn how Net Pay tax relief reduces your cost and boosts 1/54th CARE pay.',
    primaryKeyword: 'NHS pension contributions',
    keywords: [
      'NHS pension contributions',
      'NHS pension tiers 2026/27',
      'NHSBSA member contributions',
      'SPPA pension contribution rates',
      'NHS pension tax relief',
      '2015 CARE pension scheme',
    ],
    excerpt:
      'A practical breakdown of 2026/2027 NHSBSA and SPPA pension brackets, why part-time staff pay on actual earnings, and how tax relief lowers your net cost.',
    publishedDate: '2026-04-06',
    lastUpdated: '2026-12-02',
    readTime: '6 min read',
    categoryLabel: 'NHS Pensions',
    authorNote:
      'Prepared by the NHS Staff Calculator Editorial Team for informational guidance only. This article does not constitute regulated financial or pension advice.',
    featuredImage: {
      src: '/images/guides/nhs-pension-contributions-explained-2026-2027.webp',
      alt: 'Wooden NHS retirement piggy bank with UK coins and notes next to a blue stethoscope and notebook on a sunlit wooden desk',
      width: 1200,
      height: 670,
      caption: 'NHS Pension Scheme contributions receive automatic Net Pay tax relief at your highest marginal Income Tax rate.',
    },
    intro:
      'NHS pension contributions are deducted on a tiered, whole-salary basis, meaning your actual annual pensionable pay—including unsocial hours and London HCAS—sets the percentage rate applied across your entire pensionable income.',
    sections: [
      {
        id: 'pension-tiers-2026-2027',
        heading: '2026/2027 NHS Pension Member Contribution Tiers',
        paragraphs: [
          'From 1 April 2026, England and Wales member contribution boundaries were uplifted by 3.8% (in line with CPI) so routine pay awards are less likely to push staff unexpectedly into a higher bracket. NHS Scotland operates separate SPPA member contribution tiers under SPPA Circular 2026/03. Check which tier applies to your earnings with our [NHS Pension Contribution Calculator](/nhs-pension-contribution-calculator/).',
        ],
        subsections: [
          {
            id: 'whole-salary-and-part-time',
            heading: 'Whole-Salary Tiers & Part-Time Assessment (NHSBSA vs SPPA)',
            paragraphs: [
              'NHS pension tiers use a whole-salary approach: once your actual annual pensionable pay crosses into a tier, that percentage applies to all of your pensionable earnings—not just the slice above the boundary. Crucially, tiers are based on actual pensionable earnings rather than whole-time equivalent (WTE) salary, so part-time nurses, midwives, and admin staff often sit in a lower percentage tier than full-time colleagues on the same pay band.',
            ],
          },
          {
            id: 'what-counts-pensionable',
            heading: 'What Pay Elements Count as Pensionable?',
            paragraphs: [
              'Basic salary, High Cost Area Supplements (HCAS), plain-time additional hours up to full-time hours, and contractual [Section 2 unsocial hours enhancements](/blog/nhs-unsocial-hours-pay-explained/) are all pensionable. Standard [Section 3 overtime](/blog/nhs-overtime-rates-explained/) worked above full-time weekly hours (37.5h in England/Wales/NI, 36h in Scotland) is non-pensionable.',
            ],
          },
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
        links: [
          { label: 'Check Your Exact NHS Pension Tier & Headroom', href: '/nhs-pension-contribution-calculator/' },
        ],
      },
      {
        id: 'tax-relief-net-pay',
        heading: 'Why Your Net Cost Is Lower Than Your Headline Percentage',
        paragraphs: [
          'Because the NHS Pension Scheme uses a Net Pay Arrangement, your real take-home pay reduction is significantly lower than your headline member percentage—especially once you factor in tax relief and employer funding.',
        ],
        subsections: [
          {
            id: 'net-pay-tax-relief-vs-ni',
            heading: 'Net Pay Tax Relief vs National Insurance & Student Loans',
            paragraphs: [
              'Your pension deduction is taken before Income Tax is calculated. If you are a basic-rate taxpayer (20% in England, Wales, and Northern Ireland) paying 8.3% into your pension, each £100 contributed only lowers your net pay by £80 because you avoid £20 in Income Tax. For higher-rate taxpayers (40% in England/Wales/NI, or 42% in Scotland), the net cost drops to £60 or £58 per £100 contributed.',
              'Remember that NHS pension contributions do not reduce Class 1 National Insurance or Student Loan deductions; only an [NHS salary sacrifice scheme](/nhs-salary-sacrifice-calculator/) lowers NIable gross pay. See the full payslip calculation order in our guide on [calculating NHS take-home pay after tax and pension](/blog/calculate-nhs-take-home-pay-after-tax-and-pension/).',
            ],
          },
          {
            id: 'care-accrual-and-employer-rate',
            heading: '2015 CARE Scheme 1/54th Accrual & Employer Rate',
            paragraphs: [
              'Under the 2015 Career Average Revalued Earnings (CARE) scheme, you earn an annual guaranteed pension equal to 1/54th of each year’s pensionable pay, revalued annually by CPI + 1.5% while active. Meanwhile, NHS employers contribute 23.7% in England and Wales (22.5% in Scotland, 23.2% in HSC Northern Ireland). Estimate both your monthly deduction and annual CARE accrual on the [NHS Pension Calculator](/nhs-pension-calculator/) or full [NHS Pay Calculator](/nhs-pay-calculator/).',
            ],
          },
        ],
        links: [
          { label: 'Estimate 2015 CARE Pension Accrual', href: '/nhs-pension-calculator/' },
          { label: 'Calculate Full Net Take-Home Pay', href: '/nhs-pay-calculator/' },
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
    faqs: [
      {
        question: 'Do part-time NHS staff pay pension contributions on full-time or actual pay?',
        answer:
          'Part-time NHS staff are assessed on their actual annualised pensionable pay, not their whole-time equivalent (WTE) salary. Working fewer hours can place you in a lower contribution percentage tier.',
      },
      {
        question: 'Can unsocial hours push my NHS pension into a higher tier?',
        answer:
          'Yes. Because Section 2 unsocial hours enhancements on contracted hours are pensionable, regular night or weekend shifts are included in your pensionable pay assessment and can move you into the next tier if you sit near a boundary.',
      },
      {
        question: 'Do NHS pension contributions reduce Class 1 National Insurance?',
        answer:
          'No. NHS pension contributions receive Income Tax relief via a Net Pay Arrangement, but Class 1 National Insurance and Student Loan repayments are still calculated on your gross pay before the pension deduction.',
      },
      {
        question: 'Are NHS pension contribution tiers different in Scotland?',
        answer:
          'Yes. NHS Scotland is administered by the Scottish Public Pensions Agency (SPPA), which uses separate 2026/2027 contribution brackets (ranging from 5.7% to 12.7%) and a 22.5% employer contribution rate.',
      },
    ],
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
    metaTitle: 'NHS Unsocial Hours Pay 2026/27: Nights, Weekends & BH',
    metaDescription:
      'Check 2026/27 NHS unsocial hours pay rates for nights, Saturdays, Sundays and bank holidays under AfC Section 2, including Band 2 to 9 enhancements.',
    primaryKeyword: 'NHS unsocial hours pay',
    keywords: [
      'NHS unsocial hours pay',
      'AfC Section 2 enhancements',
      'NHS night shift pay rates 2026/27',
      'NHS Sunday enhancement rate',
      'NHS bank holiday pay rate',
      'are NHS unsocial hours pensionable',
    ],
    excerpt:
      'Exact Section 2 enhancement percentages by pay band, what hours qualify as night shifts, and why HCAS is excluded from shift calculations.',
    publishedDate: '2026-04-06',
    lastUpdated: '2026-12-02',
    readTime: '6 min read',
    categoryLabel: 'Shifts & Enhancements',
    authorNote:
      'Prepared by the NHS Staff Calculator Editorial Team for informational guidance only. Always verify local Trust rostering interpretations with your payroll department.',
    featuredImage: {
      src: '/images/guides/nhs-unsocial-hours-pay-explained-2026-2027.webp',
      alt: 'NHS nurse reviewing a digital staff roster tablet at a hospital ward nurse station during an evening shift',
      width: 1200,
      height: 670,
      caption: 'Section 2 unsocial hours enhancements boost basic pay for qualifying night, weekend, and bank holiday shifts.',
    },
    intro:
      'NHS unsocial hours pay under Agenda for Change Section 2 adds between 30% and 83% onto your basic hourly rate when you work qualifying weeknight, Saturday, Sunday, or public holiday shifts—boosting both monthly take-home pay and annual pensionable earnings.',
    sections: [
      {
        id: 'section-2-rates',
        heading: 'Agenda for Change Section 2 Enhancement Rates',
        paragraphs: [
          'For ward nurses, midwives, healthcare assistants, radiographers, and paramedics, Section 2 enhancements compensate staff for maintaining round-the-clock NHS services outside standard daytime Monday–Friday hours. Model your monthly rota instantly with our [NHS Unsocial Hours Calculator](/nhs-unsocial-hours-calculator/).',
        ],
        subsections: [
          {
            id: 'qualifying-shift-windows',
            heading: 'Qualifying Hours for Weeknights, Saturdays, Sundays & Bank Holidays',
            paragraphs: [
              'Under Agenda for Change Section 2, weekday night enhancements apply to hours worked between 8:00 pm and 6:00 am Monday to Friday. All hours worked on Saturdays (midnight to midnight) receive the weeknight/Saturday enhancement, while all hours worked on Sundays and general public holidays (midnight to midnight) attract the higher Sunday/public holiday rate.',
              'If you work a shift specifically on a UK public holiday—or want to separate contractual shift enhancements from public holiday overtime—compare both scenarios in the [NHS Bank Holiday Pay Calculator](/nhs-bank-holiday-pay-calculator/).',
            ],
          },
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
        links: [
          { label: 'Build Your Monthly Roster in the Unsocial Hours Calculator', href: '/nhs-unsocial-hours-calculator/' },
          { label: 'Check Public Holiday Shift Pay', href: '/nhs-bank-holiday-pay-calculator/' },
        ],
      },
      {
        id: 'key-rules',
        heading: 'Important Rules on Basic Pay, HCAS & Pensionability',
        paragraphs: [
          'Two national rules frequently catch NHS staff off guard when checking their ESR payslips against manual shift totals.',
        ],
        subsections: [
          {
            id: 'hcas-exclusion-rule',
            heading: 'Why London Weighting (HCAS) Is Excluded from Enhancements',
            paragraphs: [
              'Section 2 enhancement percentages apply strictly to your basic [NHS pay band](/blog/nhs-pay-bands-explained/) hourly rate—Inner London, Outer London, and Fringe High Cost Area Supplements (HCAS) are excluded before multiplying. Similarly, standard overtime is calculated separately under [Section 3 overtime rules](/blog/nhs-overtime-rates-explained/) rather than stacked on top of Section 2 percentages.',
            ],
          },
          {
            id: 'unsocial-pension-and-take-home',
            heading: 'How Unsocial Hours Affect Pension & Take-Home Pay',
            paragraphs: [
              'Because Section 2 enhancements on standard contracted hours are pensionable, they increase your 1/54th CARE pension accrual—and can also affect which [NHS pension contribution tier](/blog/nhs-pension-contributions-explained/) applies to your earnings. Combine your basic pay, unsocial hours, tax code, and pension tier inside our main [NHS Pay Calculator](/nhs-pay-calculator/) or [NHS Overtime Calculator](/nhs-overtime-calculator/).',
            ],
          },
        ],
        links: [
          { label: 'Calculate Net Pay Including Unsocial Hours', href: '/nhs-pay-calculator/' },
          { label: 'Compare Unsocial Hours vs Section 3 Overtime', href: '/nhs-overtime-calculator/' },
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
    faqs: [
      {
        question: 'What hours count as an NHS night shift under Section 2?',
        answer:
          'For Monday to Friday shifts under Agenda for Change Section 2, unsocial night enhancement rates apply between 8:00 pm and 6:00 am. If a shift begins before 8:00 pm or finishes after 6:00 am, only the qualifying unsocial portion normally attracts the night percentage unless local occupational rules state otherwise.',
      },
      {
        question: 'Do part-time NHS staff receive Section 2 unsocial hours pay?',
        answer:
          'Yes. Part-time staff receive the same Section 2 percentage enhancements (+30% to +83% depending on band and day) on contracted unsocial shifts and on plain-time additional hours worked up to the full-time threshold.',
      },
      {
        question: 'Are NHS unsocial hours payments pensionable?',
        answer:
          'Yes. Section 2 unsocial hours enhancements earned on contracted hours (up to whole-time equivalent hours) are pensionable, meaning they count towards both your member contribution tier and your 2015 CARE pension build-up.',
      },
      {
        question: 'Can you get Section 2 unsocial hours and Section 3 overtime on the same hours?',
        answer:
          'No. Hours paid as Section 3 overtime (1.5x standard or 2.0x public holiday) do not also receive Section 2 unsocial hours enhancements on top.',
      },
    ],
    relatedCalculators: [
      'nhs-unsocial-hours-calculator',
      'nhs-bank-holiday-pay-calculator',
      'nhs-overtime-calculator',
      'nhs-pay-calculator',
    ],
    relatedCategory: 'nhs-shift-calculators',
    relatedArticles: [
      'nhs-overtime-rates-explained',
      'nhs-pay-bands-explained',
      'nhs-pension-contributions-explained',
    ],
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
    metaTitle: 'NHS Overtime Rates 2026/27: Section 3, Bank & TOIL UK',
    metaDescription:
      'Understand 2026/27 NHS overtime rates under AfC Section 3: 1.5x standard, 2.0x bank holidays, part-time plain time, bank shifts and Band 8b+ TOIL.',
    primaryKeyword: 'NHS overtime rates',
    keywords: [
      'NHS overtime rates',
      'NHS overtime rates 2026/27',
      'AfC Section 3 overtime',
      'NHS 1.5x overtime',
      'NHS bank holiday overtime 2.0x',
      'part-time NHS plain time',
      'NHS TOIL Band 8b',
    ],
    excerpt:
      'Understand when 1.5x or 2.0x NHS overtime applies, why part-time staff receive plain time up to 37.5h/36h, and how bank shifts differ from overtime.',
    publishedDate: '2026-04-06',
    lastUpdated: '2026-12-02',
    readTime: '5 min read',
    categoryLabel: 'Overtime & Bank Shifts',
    authorNote:
      'Prepared by the NHS Staff Calculator Editorial Team for informational guidance only. Local Trust bank rates can vary.',
    featuredImage: {
      src: '/images/guides/nhs-overtime-rates-explained-2026-2027.webp',
      alt: 'Green NHS staff lanyard and ID card beside a wristwatch, digital clock and paper timesheet clipboard on a clinic desk',
      width: 1200,
      height: 670,
      caption: 'Section 3 overtime applies once weekly hours exceed full-time contractual hours (37.5h in E/W/NI or 36h in Scotland).',
    },
    intro:
      'NHS overtime rates depend on your Agenda for Change pay band, whether your extra shifts exceed full-time weekly hours (37.5h or 36h in Scotland), and whether you work contracted overtime or separate NHS Staff Bank shifts.',
    sections: [
      {
        id: 'section-3-overtime',
        heading: 'Standard NHS Overtime Rules (Bands 2 to 8a)',
        paragraphs: [
          'Under Agenda for Change Section 3, eligible staff who work authorised hours above full-time weekly hours receive enhanced overtime multipliers unless they choose Time Off in Lieu (TOIL). Calculate exact extra shift pay in our [NHS Overtime Calculator](/nhs-overtime-calculator/).',
        ],
        subsections: [
          {
            id: 'standard-vs-bank-holiday-overtime',
            heading: 'When 1.5x Standard & 2.0x Public Holiday Rates Apply',
            paragraphs: [
              'For staff in Bands 2 to 8a, standard authorised overtime above 37.5 hours per week in England, Wales, and Northern Ireland (or above 36 hours in NHS Scotland) is paid at time-and-a-half (1.5x basic hourly rate). Authorised overtime worked on general public holidays is paid at double time (2.0x basic hourly rate)—see how public holiday overtime compares with rostered shifts in our [NHS Bank Holiday Pay Calculator](/nhs-bank-holiday-pay-calculator/).',
            ],
          },
          {
            id: 'band-8b-9-toil',
            heading: 'Band 8b to Band 9 Overtime & TOIL Rules',
            paragraphs: [
              'Senior managers and clinicians in Bands 8b, 8c, 8d, and Band 9 are not eligible for paid Agenda for Change Section 3 overtime and receive Time Off in Lieu (TOIL) instead when authorised additional hours are worked.',
            ],
          },
        ],
        links: [
          { label: 'Calculate NHS Overtime & Part-Time Extra Hours', href: '/nhs-overtime-calculator/' },
          { label: 'Check Bank Holiday 2.0x Overtime Pay', href: '/nhs-bank-holiday-pay-calculator/' },
        ],
      },
      {
        id: 'part-time-vs-bank',
        heading: 'Part-Time Plain Time & NHS Bank Shifts',
        paragraphs: [
          'Two common areas of confusion on UK NHS payslips are extra hours worked by part-time staff and shifts booked via a Trust’s staff bank.',
        ],
        subsections: [
          {
            id: 'part-time-plain-time',
            heading: 'How Part-Time Hours Work Up to 37.5h (or 36h in Scotland)',
            paragraphs: [
              'If you are contracted part-time (for example, 30 hours per week—check your base hourly rate via the [NHS Salary Calculator](/nhs-salary-calculator/)), any additional hours worked up to the full-time weekly threshold (37.5h, or 36h in Scotland) are paid at plain time (1.0x) plus any qualifying [Section 2 unsocial hours enhancements](/blog/nhs-unsocial-hours-pay-explained/). Only authorised hours above the full-time threshold qualify for 1.5x overtime.',
            ],
          },
          {
            id: 'nhs-bank-shifts-wtr',
            heading: 'Staff Bank Shifts & 12.07% Rolled-Up Holiday Pay',
            paragraphs: [
              'Shifts booked through a Trust internal staff bank or NHS Professionals are usually paid at set bank hourly rates (often including 12.07% rolled-up Working Time Regulations holiday pay) rather than 1.5x Section 3 overtime. Estimate how extra overtime or bank income affects your tax, National Insurance, and pension using our [NHS Pay Calculator](/nhs-pay-calculator/).',
            ],
          },
        ],
        links: [
          { label: 'Estimate Take-Home Pay with Overtime', href: '/nhs-pay-calculator/' },
          { label: 'Check Pro-Rata Part-Time Salary', href: '/nhs-salary-calculator/' },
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
    faqs: [
      {
        question: 'Is NHS overtime pensionable under the 2015 CARE Scheme?',
        answer:
          'No. Section 3 overtime worked above standard full-time weekly hours (37.5h in England/Wales/NI, 36h in Scotland) is non-pensionable. However, plain-time extra hours worked by part-time staff up to full-time hours are pensionable.',
      },
      {
        question: 'Do part-time NHS staff get 1.5x overtime on extra shifts?',
        answer:
          'Only once total weekly hours exceed full-time hours (37.5h, or 36h in Scotland). Extra hours below the full-time threshold are paid at 1.0x plain time plus any applicable Section 2 unsocial hours enhancement.',
      },
      {
        question: 'Are NHS Bank shifts paid at overtime rates?',
        answer:
          'Usually no. Bank shifts are separate zero-hours engagements paid at your Trust’s bank rate—often with 12.07% rolled-up annual leave pay added—rather than contractual 1.5x Section 3 overtime.',
      },
      {
        question: 'Does London Weighting (HCAS) increase NHS overtime hourly rates?',
        answer:
          'No. Agenda for Change Section 3 overtime (1.5x and 2.0x) is calculated on your basic hourly salary only, excluding High Cost Area Supplements.',
      },
    ],
    relatedCalculators: [
      'nhs-overtime-calculator',
      'nhs-pay-calculator',
      'nhs-unsocial-hours-calculator',
      'nhs-bank-holiday-pay-calculator',
    ],
    relatedCategory: 'nhs-shift-calculators',
    relatedArticles: [
      'nhs-unsocial-hours-pay-explained',
      'nhs-pay-bands-explained',
      'how-to-calculate-nhs-take-home-pay-after-tax',
    ],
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
    metaTitle: 'Calculate NHS Take-Home Pay After Tax (2026/27 UK Guide)',
    metaDescription:
      'Step-by-step 2026/27 UK guide to calculate NHS take-home pay after Income Tax, Class 1 National Insurance and Student Loans across all four nations.',
    primaryKeyword: 'calculate NHS take-home pay after tax',
    keywords: [
      'calculate NHS take-home pay after tax',
      'NHS net pay calculator 2026/27',
      'NHS Income Tax bands',
      'NHS Class 1 National Insurance',
      'Scottish Income Tax NHS',
      'NHS payslip deductions',
    ],
    excerpt:
      'Learn the exact 2026/2027 formula to turn your NHS Agenda for Change salary into net monthly take-home pay after UK/Scottish Income Tax, Class 1 NI, and Student Loans.',
    publishedDate: '2026-12-02',
    lastUpdated: '2026-12-02',
    readTime: '7 min read',
    categoryLabel: 'NHS Tax & Net Pay',
    authorNote:
      'Prepared by the NHS Staff Calculator Editorial Team for informational guidance only. Verify exact figures against your ESR payslip and HMRC tax code.',
    featuredImage: {
      src: '/images/guides/how-to-calculate-nhs-take-home-pay-after-tax-2026-2027.webp',
      alt: 'Close-up of a desk calculator showing the tax rate key beside a pencil and yellow notepad for checking NHS payslip deductions',
      width: 1200,
      height: 670,
      caption: 'Understanding PAYE Income Tax bands, Class 1 National Insurance thresholds, and your HMRC tax code is key to checking your NHS net payslip.',
    },
    intro:
      'To calculate your NHS take-home pay after tax in 2026/2027, start from your total taxable gross pay, deduct any salary sacrifice and NHS pension contributions, apply your HMRC tax code (UK or Scottish Income Tax bands), and subtract Class 1 National Insurance plus any Student Loan plan.',
    sections: [
      {
        id: 'gross-nhs-salary-components',
        heading: 'Step 1: Work Out Your Gross NHS Taxable Pay',
        paragraphs: [
          'Before deducting tax, add together every taxable element of your NHS pay for the year so your baseline figure matches ESR.',
        ],
        subsections: [
          {
            id: 'gross-pay-and-salary-sacrifice',
            heading: 'Basic AfC Pay, Pro-Rata Hours, HCAS & Salary Sacrifice',
            paragraphs: [
              'Start with your basic [NHS Agenda for Change pay band](/nhs-band-calculator/) salary (scaled to your contracted hours if you work part-time using our [NHS Salary Calculator](/nhs-salary-calculator/)), then add any London High Cost Area Supplement (HCAS), [Section 2 unsocial hours](/nhs-unsocial-hours-calculator/), and [Section 3 overtime](/nhs-overtime-calculator/).',
              'If you participate in an [NHS salary sacrifice scheme](/nhs-salary-sacrifice-calculator/) such as NHS Fleet Solutions or Cycle to Work, subtract that annual sacrifice amount first because it reduces your gross pay before Income Tax, Class 1 National Insurance, and Student Loan repayments are assessed.',
            ],
          },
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
          'Next, apply your HMRC tax code—typically 1257L in 2026/2027, which provides a £12,570 tax-free Personal Allowance. If you contribute to the NHS Pension Scheme, your pension deduction is taken before Income Tax under a Net Pay Arrangement—follow our companion guide on [calculating NHS take-home pay after tax and pension contributions](/blog/calculate-nhs-take-home-pay-after-tax-and-pension/) for that exact step.',
        ],
        subsections: [
          {
            id: 'england-wales-ni-vs-scotland-tax',
            heading: 'England, Wales & NI Bands vs Scottish Income Tax',
            paragraphs: [
              'For England, Wales, and Northern Ireland, taxable pay above £12,570 is taxed across three bands (20%, 40%, and 45%). For NHS Scotland staff (tax code S1257L), HMRC applies six Scottish Income Tax bands starting at 19% and stepping through 20%, 21%, 42%, 45%, and 48%. Test any UK tax code directly inside our [NHS Tax Calculator](/nhs-tax-calculator/).',
            ],
          },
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
          'Once Income Tax is calculated, deduct Employee Class 1 National Insurance and any Student Loan plan to arrive at your monthly NHS net pay.',
        ],
        subsections: [
          {
            id: 'class-1-ni-and-student-loan-plans',
            heading: 'Class 1 NI Thresholds & Student Loan Plans 1, 2, 4 & 5',
            paragraphs: [
              'In 2026/2027 across all four UK nations, Employee Class 1 National Insurance (Category A) charges 0% on the first £12,570 (£1,048/month), 8% on gross NIable pay between £12,570 and £50,270, and 2% on earnings above £50,270. Check your exact NI slice with our [NHS National Insurance Calculator](/nhs-national-insurance-calculator/).',
              'If you have an outstanding Student Loan, repay 9% above your plan threshold—£26,900 (Plan 1), £29,385 (Plan 2), £33,795 (Plan 4 Scotland), or £25,000 (Plan 5)—plus 6% above £21,000 if you hold a Postgraduate Loan. Model your loan deductions in the [NHS Student Loan Calculator](/nhs-student-loan-calculator/) or run everything together on our main [NHS Pay Calculator](/nhs-pay-calculator/).',
            ],
          },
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
    faqs: [
      {
        question: 'How much tax and National Insurance does an NHS Band 5 nurse pay in 2026/27?',
        answer:
          'On the £32,073 England Band 5 Entry salary with tax code 1257L and active NHS Pension (8.3% tier), Income Tax is approximately £3,368.19/year and Class 1 National Insurance is £1,560.24/year—leaving around £2,040.21 net per month before any Student Loan.',
      },
      {
        question: 'Why does my NHS payslip show a tax code other than 1257L?',
        answer:
          'HMRC adjusts your tax code if you owe underpaid tax from a prior year, claim professional registration fees (such as NMC or HCPC), work a second job, or receive taxable benefits. Scottish residents have an S prefix (such as S1257L) and Welsh residents have a C prefix (C1257L).',
      },
      {
        question: 'Does NHS salary sacrifice reduce both tax and National Insurance?',
        answer:
          'Yes. Approved salary sacrifice deductions (such as NHS lease cars or Cycle to Work) reduce your gross contractual pay before Income Tax, Class 1 National Insurance, and Student Loan repayments are calculated.',
      },
      {
        question: 'Is National Insurance deducted before or after NHS pension?',
        answer:
          'Class 1 National Insurance is assessed on your gross NIable pay without deducting NHS Pension contributions, whereas PAYE Income Tax is calculated after your NHS Pension deduction under Net Pay rules.',
      },
    ],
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
    metaTitle: 'NHS Take-Home Pay After Tax & Pension (2026/27 UK Guide)',
    metaDescription:
      'Learn how to calculate NHS take-home pay after tax and pension contributions for 2026/27 using Net Pay tax relief, NHSBSA/SPPA tiers and Class 1 NI.',
    primaryKeyword: 'calculate NHS take-home pay after tax and pension',
    keywords: [
      'calculate NHS take-home pay after tax and pension',
      'NHS Net Pay Arrangement',
      'NHSBSA pension tiers',
      'SPPA pension tiers',
      'NHS Band 5 take-home pay 2026/27',
    ],
    excerpt:
      'See the exact payroll sequence for calculating NHS net pay after 2026/27 NHS Pension tiers, Net Pay Income Tax relief, Class 1 NI, and Student Loans.',
    publishedDate: '2026-12-02',
    lastUpdated: '2026-12-02',
    readTime: '7 min read',
    categoryLabel: 'NHS Pay & Pensions',
    authorNote:
      'Prepared by the NHS Staff Calculator Editorial Team for informational guidance only. This article does not constitute regulated financial or pension advice.',
    featuredImage: {
      src: '/images/guides/nhs-take-home-pay-after-tax-and-pension-2026-2027.webp',
      alt: 'Silver laptop keyboard beside a blue stethoscope on a white desk representing UK NHS pay, tax and pension calculations',
      width: 1200,
      height: 670,
      caption: 'NHS Pension contributions are deducted before PAYE Income Tax under a Net Pay Arrangement, reducing your taxable income before 2026/27 tax bands apply.',
    },
    intro:
      'Most NHS nurses, midwives, allied health professionals, and support staff belong to the 2015 CARE Pension Scheme, so calculating your true take-home pay means deducting your NHS pension percentage before Income Tax—while still assessing National Insurance and Student Loans on gross pay.',
    sections: [
      {
        id: 'payroll-deduction-order',
        heading: '1. Follow the Exact NHS Payroll Deduction Order',
        paragraphs: [
          'A frequent mistake when checking an NHS payslip manually is deducting Income Tax before pension contributions, which understates your take-home pay.',
        ],
        subsections: [
          {
            id: 'net-pay-arrangement-explained',
            heading: 'Net Pay Tax Relief Explained',
            paragraphs: [
              'Under HMRC rules, the NHS Pension Scheme operates a Net Pay Arrangement: your pension percentage is subtracted from pensionable gross pay before Income Tax is calculated, giving you automatic tax relief at your highest marginal tax rate.',
              'However, NHS Pension contributions do not lower your Class 1 National Insurance or Student Loan deductions. Only [NHS salary sacrifice schemes](/nhs-salary-sacrifice-calculator/) reduce NIable gross pay. Use our [NHS Pay Calculator](/nhs-pay-calculator/) to calculate all four deductions together for England, Wales, Scotland, and Northern Ireland.',
            ],
          },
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
          'First, calculate your actual annual pensionable pay: pro-rata basic salary + London HCAS + regular [Section 2 unsocial hours](/nhs-unsocial-hours-calculator/) (excluding standard non-pensionable Section 3 overtime above full-time hours). Because tiers assess actual pay rather than whole-time equivalent salary, part-time staff often sit in a lower bracket—verify yours with our [NHS Pension Contribution Calculator](/nhs-pension-contribution-calculator/).',
        ],
        subsections: [
          {
            id: 'nhsbsa-sppa-hsc-tiers',
            heading: 'NHSBSA, SPPA & HSC Northern Ireland Tier Differences',
            paragraphs: [
              'For 2026/2027, England, Wales, and HSC Northern Ireland tiers range from 5.2% to 12.5%, while NHS Scotland SPPA tiers range from 5.7% to 12.7%. Multiply your pensionable pay by that single whole-salary tier rate, and estimate your annual 1/54th retirement build-up on our [NHS Pension Calculator](/nhs-pension-calculator/).',
            ],
          },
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
          'Once your pension deduction is subtracted from gross pay, apply your Personal Allowance and national Income Tax bands, then deduct Class 1 National Insurance and Student Loans on gross NIable pay.',
        ],
        subsections: [
          {
            id: 'gross-vs-niable-pay',
            heading: 'Comparing Taxable Pay vs NIable Pay on Your Payslip',
            paragraphs: [
              'Subtract your annual NHS Pension deduction from gross pay to get your taxable income, then apply your £12,570 Personal Allowance (code 1257L) and [UK or Scottish Income Tax bands](/nhs-tax-calculator/). For a basic-rate taxpayer (20%), pension tax relief immediately cuts your out-of-pocket pension cost by 20p in the pound; for a higher-rate taxpayer (40% or 42% in Scotland), it cuts the cost by 40p or 42p.',
              'Finally, calculate 8%/2% [Class 1 National Insurance](/nhs-national-insurance-calculator/) and any [Student Loan repayments](/nhs-student-loan-calculator/) on gross NIable pay (before subtracting pension). Subtracting pension + Income Tax + National Insurance + Student Loans gives your exact annual and monthly NHS net take-home pay.',
            ],
          },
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
    faqs: [
      {
        question: 'Why does the NHS deduct pension before Income Tax?',
        answer:
          'The NHS Pension Scheme operates under a Net Pay Arrangement, meaning your Trust deducts your pension contribution from gross pay before applying PAYE Income Tax—giving you immediate tax relief at 20%, 40%, or 45% (or Scottish rates).',
      },
      {
        question: 'How much does an Inner London Band 5 nurse take home after tax and pension?',
        answer:
          'On the 2026/2027 England Band 5 Entry salary (£32,073) plus Inner London HCAS (£6,414.60, total £38,487.60), the pension tier is 9.8%, leaving approximately £2,351.10 net per month on tax code 1257L with no Student Loan.',
      },
      {
        question: 'Are Student Loan repayments calculated before or after NHS pension?',
        answer:
          'Student Loan deductions are calculated on your gross pay before NHS pension contributions are taken, unless you reduce gross pay through an approved salary sacrifice arrangement.',
      },
      {
        question: 'How much retirement pension does £32,073 earn in the 2015 CARE Scheme?',
        answer:
          'At the standard 1/54th build-up rate, £32,073 of pensionable pay earns £593.94 per year of guaranteed annual pension for retirement, which then revalues each year by CPI + 1.5% while you remain an active member.',
      },
    ],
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
