import { AuthorProfileTemplate } from '@/components/authors/AuthorProfileTemplate';
import { EDITORIAL_TEAM_AUTHOR } from '@/data/authors';
import { buildPageMetadata } from '@/lib/seo/config';

export const metadata = buildPageMetadata({
  title: 'NHS Staff Calculator Editorial Team | Authors',
  description:
    'Meet the NHS Staff Calculator Editorial Team creating UK NHS pay, pension, tax, shift, and employment guides for 2026/2027 using official NHS and HMRC sources.',
  path: '/authors/nhs-staff-calculator-editorial-team/',
  absoluteTitle: true,
});

export default function EditorialTeamAuthorPage() {
  return <AuthorProfileTemplate author={EDITORIAL_TEAM_AUTHOR} />;
}
