'use client';

import dynamic from 'next/dynamic';
import type { CalculatorSlug, CategorySlug } from '@/types/calculator';

const PayCalculatorsWidget = dynamic(() =>
  import('./widgets/PayCalculatorsWidget').then((m) => m.PayCalculatorsWidget)
);
const PensionCalculatorsWidget = dynamic(() =>
  import('./widgets/PensionCalculatorsWidget').then((m) => m.PensionCalculatorsWidget)
);
const ShiftCalculatorsWidget = dynamic(() =>
  import('./widgets/ShiftCalculatorsWidget').then((m) => m.ShiftCalculatorsWidget)
);
const EmploymentCalculatorsWidget = dynamic(() =>
  import('./widgets/EmploymentCalculatorsWidget').then((m) => m.EmploymentCalculatorsWidget)
);
const TaxCalculatorsWidget = dynamic(() =>
  import('./widgets/TaxCalculatorsWidget').then((m) => m.TaxCalculatorsWidget)
);

export function CalculatorWidgetDispatcher({
  slug,
  category,
}: {
  slug: CalculatorSlug;
  category: CategorySlug;
}) {
  switch (category) {
    case 'nhs-pay-calculators':
      return <PayCalculatorsWidget slug={slug} />;
    case 'nhs-pension-calculators':
      return <PensionCalculatorsWidget slug={slug} />;
    case 'nhs-shift-calculators':
      return <ShiftCalculatorsWidget slug={slug} />;
    case 'nhs-employment-calculators':
      return <EmploymentCalculatorsWidget slug={slug} />;
    case 'nhs-tax-calculators':
      return <TaxCalculatorsWidget slug={slug} />;
  }
}
