import { CalculatorPageTemplate } from '@/components/calculators/CalculatorPageTemplate';
import { createCalculatorMetadata, requireCalculator } from '@/lib/seo/pageHelpers';

export const metadata = createCalculatorMetadata('nhs-pay-rise-calculator');

export default function Page() {
  return <CalculatorPageTemplate calc={requireCalculator('nhs-pay-rise-calculator')} />;
}
