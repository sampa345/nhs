import { roundMoney } from '@/lib/formatting/currency';
import { calculateFullNhsPay2026_2027 } from './fullPay';
import { calculateBasicHourlyRate } from './shiftsAndOvertime';
import type {
  FullPayCalculationResult,
  HcasZone,
  StudentLoanPlan,
  UkJurisdiction,
} from '@/types/payroll';

export type PayRiseMode = 'add-rise' | 'reverse-existing';

export interface NhsPayRiseInput {
  fullTimeBasicSalary: number;
  payRisePercent: number;
  mode: PayRiseMode;
  jurisdiction: UkJurisdiction;
  contractedWeeklyHours?: number;
  hcasZone?: HcasZone;
  pensionOptIn?: boolean;
  studentLoanPlan?: StudentLoanPlan;
  hasPostgraduateLoan?: boolean;
  taxCode?: string;
  backPayMonths?: number;
}

export interface NhsPayRiseResult {
  before: FullPayCalculationResult;
  after: FullPayCalculationResult;
  preRiseFtSalary: number;
  postRiseFtSalary: number;
  preRiseHourly: number;
  postRiseHourly: number;
  grossAnnualGain: number;
  grossMonthlyGain: number;
  netAnnualGain: number;
  netMonthlyGain: number;
  taxMonthlyDiff: number;
  niMonthlyDiff: number;
  pensionMonthlyDiff: number;
  studentLoanMonthlyDiff: number;
  backPayMonths: number;
  grossBackPay: number;
  netBackPay: number;
  pensionTierChanged: boolean;
  warnings: string[];
}

export function calculateNhsPayRise2026_2027(input: NhsPayRiseInput): NhsPayRiseResult {
  const safePct = Math.max(0, Math.min(100, input.payRisePercent));
  const multiplier = 1 + safePct / 100;
  const clampedMonths = Math.max(0, Math.min(12, Math.round(input.backPayMonths ?? 0)));

  const preRiseFtSalary =
    input.mode === 'reverse-existing'
      ? roundMoney(input.fullTimeBasicSalary / multiplier)
      : roundMoney(input.fullTimeBasicSalary);

  const postRiseFtSalary =
    input.mode === 'reverse-existing'
      ? roundMoney(input.fullTimeBasicSalary)
      : roundMoney(input.fullTimeBasicSalary * multiplier);

  const before = calculateFullNhsPay2026_2027({
    fullTimeBasicSalary: preRiseFtSalary,
    jurisdiction: input.jurisdiction,
    contractedWeeklyHours: input.contractedWeeklyHours,
    hcasZone: input.hcasZone,
    pensionOptIn: input.pensionOptIn,
    studentLoanPlan: input.studentLoanPlan,
    hasPostgraduateLoan: input.hasPostgraduateLoan,
    taxCode: input.taxCode,
  });

  const after = calculateFullNhsPay2026_2027({
    fullTimeBasicSalary: postRiseFtSalary,
    jurisdiction: input.jurisdiction,
    contractedWeeklyHours: input.contractedWeeklyHours,
    hcasZone: input.hcasZone,
    pensionOptIn: input.pensionOptIn,
    studentLoanPlan: input.studentLoanPlan,
    hasPostgraduateLoan: input.hasPostgraduateLoan,
    taxCode: input.taxCode,
  });

  const preRiseHourly = calculateBasicHourlyRate(preRiseFtSalary, input.jurisdiction);
  const postRiseHourly = calculateBasicHourlyRate(postRiseFtSalary, input.jurisdiction);

  const grossAnnualGain = roundMoney(after.totalGrossPay - before.totalGrossPay);
  const grossMonthlyGain = roundMoney(grossAnnualGain / 12);
  const netAnnualGain = roundMoney(after.netPayAnnual - before.netPayAnnual);
  const netMonthlyGain = roundMoney(after.netPayMonthly - before.netPayMonthly);

  const taxMonthlyDiff = roundMoney((after.incomeTax - before.incomeTax) / 12);
  const niMonthlyDiff = roundMoney((after.nationalInsurance - before.nationalInsurance) / 12);
  const pensionMonthlyDiff = roundMoney((after.pensionContribution - before.pensionContribution) / 12);
  const studentLoanMonthlyDiff = roundMoney(
    (after.studentLoanRepayment +
      after.postgraduateLoanRepayment -
      (before.studentLoanRepayment + before.postgraduateLoanRepayment)) /
      12
  );

  const grossBackPay = roundMoney(grossMonthlyGain * clampedMonths);
  const netBackPay = roundMoney(netMonthlyGain * clampedMonths);

  const pensionTierChanged = after.pensionRate > before.pensionRate;
  const warnings = [...after.warnings];

  if (pensionTierChanged) {
    warnings.push(
      `This pay rise moves pensionable pay from the ${(before.pensionRate * 100).toFixed(1)}% NHS Pension tier into ${(after.pensionRate * 100).toFixed(1)}%, which applies across your whole pensionable salary and reduces net take-home gains.`
    );
  }

  return {
    before,
    after,
    preRiseFtSalary,
    postRiseFtSalary,
    preRiseHourly,
    postRiseHourly,
    grossAnnualGain,
    grossMonthlyGain,
    netAnnualGain,
    netMonthlyGain,
    taxMonthlyDiff,
    niMonthlyDiff,
    pensionMonthlyDiff,
    studentLoanMonthlyDiff,
    backPayMonths: clampedMonths,
    grossBackPay,
    netBackPay,
    pensionTierChanged,
    warnings,
  };
}
