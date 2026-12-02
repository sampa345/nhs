import { notFound } from 'next/navigation';
import { getCalculatorBySlug } from '@/data/calculators';
import { getCategoryBySlug } from '@/data/categories';
import { buildPageMetadata } from '@/lib/seo/config';
import type { CalculatorSlug, CategorySlug } from '@/types/calculator';

export function createCategoryMetadata(slug: CategorySlug) {
  const cat = getCategoryBySlug(slug);
  if (!cat) return {};
  return buildPageMetadata({
    title: cat.metaTitle,
    description: cat.metaDescription,
    path: `/${cat.slug}/`,
    absoluteTitle: true,
    image: {
      url: `/images/og/${cat.slug}.webp`,
      alt: `${cat.title} — Free 2026/2027 UK NHS Calculator Hub`,
      width: 1200,
      height: 630,
    },
  });
}

export function requireCategory(slug: CategorySlug) {
  const cat = getCategoryBySlug(slug);
  if (!cat) notFound();
  return cat;
}

export function createCalculatorMetadata(slug: CalculatorSlug) {
  const calc = getCalculatorBySlug(slug);
  if (!calc) return {};
  return buildPageMetadata({
    title: calc.metaTitle,
    description: calc.metaDescription,
    path: `/${calc.slug}/`,
    absoluteTitle: true,
    image: {
      url: `/images/og/${calc.slug}.webp`,
      alt: `${calc.title} (2026/2027) — NHS Staff Calculator`,
      width: 1200,
      height: 630,
    },
  });
}

export function requireCalculator(slug: CalculatorSlug) {
  const calc = getCalculatorBySlug(slug);
  if (!calc) notFound();
  return calc;
}
