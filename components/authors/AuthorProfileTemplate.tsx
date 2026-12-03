import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react';
import { getArticlesByAuthorSlug } from '@/data/authors';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { DisclaimerBanner } from '@/components/shared/DisclaimerBanner';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  buildAuthorOrganizationNode,
  buildBreadcrumbNode,
  buildJsonLdGraph,
  buildWebPageNode,
  canonicalUrl,
} from '@/lib/seo/config';
import { formatDisplayDate } from '@/lib/utils';
import type { AuthorProfile } from '@/types/seo';

export function AuthorProfileTemplate({ author }: { author: AuthorProfile }) {
  const articles = getArticlesByAuthorSlug(author.slug);
  const path = author.url;
  const pageUrl = canonicalUrl(path);

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Authors', href: '/authors/' },
    { label: author.name, href: path },
  ];

  const pageSchemaGraph = buildJsonLdGraph(
    buildWebPageNode({
      path,
      title: `${author.name} | Authors`,
      description: author.description,
      pageType: 'ProfilePage',
      dateModified: author.lastUpdated,
      breadcrumbId: `${pageUrl}#breadcrumb`,
      mainEntityId: `${pageUrl}#organization`,
    }),
    buildAuthorOrganizationNode(author),
    buildBreadcrumbNode(breadcrumbs, path)
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <JsonLd data={pageSchemaGraph} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          {author.logo && (
            <div className="shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-2">
              <Image
                src={author.logo.displayUrl}
                alt={author.logo.alt}
                width={72}
                height={72}
                referrerPolicy="no-referrer"
                className="h-16 w-16 rounded-lg object-contain sm:h-[72px] sm:w-[72px]"
              />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#149777]">
              Editorial Organization
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#2F3432] sm:text-3xl lg:text-4xl">
              {author.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {author.description}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Last verified {formatDisplayDate(author.lastUpdated)} · {articles.length} published{' '}
              {articles.length === 1 ? 'guide' : 'guides'}
            </p>
          </div>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="min-w-0 space-y-6 lg:col-span-8">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="font-display text-xl font-bold text-[#2F3432]">
              About the Editorial Team
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              {author.fullDescription.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="font-display text-xl font-bold text-[#2F3432]">
              Editorial Standards &amp; Independent Review
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
              {author.editorialStandards.map((standard) => (
                <li key={standard} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#149777]"
                    aria-hidden="true"
                  />
                  <span>{standard}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-xl border border-slate-200 bg-[#F3F4F6] p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
              <div className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0074BA]"
                  aria-hidden="true"
                />
                <p>{author.independentReviewNote}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-[#0074BA]">
              <Link href="/editorial-policy/" className="hover:underline">
                Read our Editorial Policy →
              </Link>
              <Link href="/disclaimer/" className="hover:underline">
                Read our Disclaimer →
              </Link>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="font-display text-xl font-bold text-[#2F3432]">
              Use of Official Sources
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              {author.officialSourcesNote}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {author.officialSources.map((src) => (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-1.5 font-medium text-[#0074BA] hover:underline"
                  >
                    <span>
                      {src.title} ({src.publisher})
                    </span>
                    <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="min-w-0 space-y-6 lg:col-span-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-[#2F3432]">
              Editorial Focus Areas
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {author.focusAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 font-medium text-[#2F3432]"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#149777]"
                    aria-hidden="true"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </section>

          <DisclaimerBanner compact />
        </aside>
      </div>

      <section className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-[#2F3432] sm:text-2xl">
            Articles by {author.name}
          </h2>
          <Link
            href="/blog/"
            className="text-sm font-semibold text-[#0074BA] hover:underline"
          >
            View all NHS guides →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}/`}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:border-[#0074BA]/40 hover:shadow-md"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                  <Image
                    src={article.featuredImage.src}
                    alt={article.featuredImage.alt}
                    width={article.featuredImage.width}
                    height={article.featuredImage.height}
                    sizes="(max-width: 768px) 100vw, 560px"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6 pb-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>{article.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>Published {formatDisplayDate(article.publishedDate)}</span>
                    {article.lastUpdated && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Updated {formatDisplayDate(article.lastUpdated)}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#2F3432] group-hover:text-[#0074BA]">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {article.excerpt}
                  </p>
                </div>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 px-6 pb-6 text-sm font-semibold text-[#0074BA]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Read guide: {article.title}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
