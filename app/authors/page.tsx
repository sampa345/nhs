import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AUTHORS, getArticlesByAuthorSlug } from '@/data/authors';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { DisclaimerBanner } from '@/components/shared/DisclaimerBanner';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  buildBreadcrumbNode,
  buildItemListNode,
  buildJsonLdGraph,
  buildPageMetadata,
  buildWebPageNode,
  canonicalUrl,
} from '@/lib/seo/config';
import { resolveLatestW3cDate } from '@/lib/seo/routes';
import { formatDisplayDate } from '@/lib/utils';

export const metadata = buildPageMetadata({
  title: 'Authors | NHS Staff Calculator',
  description:
    'Meet the editorial contributors behind NHSStaffCalculators.co.uk who prepare UK NHS pay, pension, shift, leave, and tax guides for 2026/2027.',
  path: '/authors/',
  absoluteTitle: true,
});

export default function AuthorsDirectoryPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Authors', href: '/authors/' },
  ];

  const path = '/authors/';
  const pageUrl = canonicalUrl(path);
  const lastVerified = resolveLatestW3cDate(AUTHORS.map((author) => author.lastUpdated));

  const pageSchemaGraph = buildJsonLdGraph(
    buildWebPageNode({
      path,
      title: 'Authors | NHS Staff Calculator',
      description:
        'Meet the editorial contributors behind NHSStaffCalculators.co.uk who prepare UK NHS pay, pension, shift, leave, and tax guides for 2026/2027.',
      pageType: 'CollectionPage',
      ...(lastVerified ? { dateModified: lastVerified } : {}),
      breadcrumbId: `${pageUrl}#breadcrumb`,
      mainEntityId: `${pageUrl}#itemlist`,
    }),
    buildItemListNode({
      path,
      name: 'NHS Staff Calculator Authors',
      items: AUTHORS.map((author) => ({
        name: author.name,
        path: author.url,
        description: author.description,
      })),
    }),
    buildBreadcrumbNode(breadcrumbs, path)
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
      <JsonLd data={pageSchemaGraph} />
      <Breadcrumbs items={breadcrumbs} />

      <header>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#2F3432] sm:text-3xl lg:text-4xl">
          Authors &amp; Editorial Contributors
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
          Learn who researches, writes, and maintains the UK NHS pay, pension, shift, and tax guides on NHSStaffCalculators.co.uk.
        </p>
        {lastVerified && (
          <p className="mt-2 text-xs text-slate-500">
            Last verified {formatDisplayDate(lastVerified)}
          </p>
        )}
      </header>

      <div className="mt-8 space-y-6">
        {AUTHORS.map((author) => {
          const articles = getArticlesByAuthorSlug(author.slug);
          return (
            <article
              key={author.slug}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-[#0074BA]/40 hover:shadow-md"
            >
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                {author.logo && (
                  <div className="shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-2">
                    <Image
                      src={author.logo.displayUrl}
                      alt={author.logo.alt}
                      width={64}
                      height={64}
                      quality={75}
                      loading="lazy"
                      sizes="64px"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-14 w-14 rounded-lg object-contain sm:h-16 sm:w-16"
                    />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#149777]">
                    Editorial Organization
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-[#2F3432]">
                    <Link href={author.url} className="hover:text-[#0074BA]">
                      {author.name}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {author.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                    <Link
                      href={author.url}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#0074BA] hover:underline"
                    >
                      <span>View {author.name} profile</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <span className="text-xs text-slate-500">
                      {articles.length} published {articles.length === 1 ? 'guide' : 'guides'}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-8">
        <DisclaimerBanner compact />
      </div>
    </div>
  );
}
