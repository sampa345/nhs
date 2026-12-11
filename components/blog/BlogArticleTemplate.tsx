import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { getCalculatorBySlug } from '@/data/calculators';
import { getCategoryBySlug } from '@/data/categories';
import { getBlogArticleBySlug } from '@/data/articles';
import { getAuthorForArticle } from '@/data/authors';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { AdSlot } from '@/components/shared/AdSlot';
import { DisclaimerBanner } from '@/components/shared/DisclaimerBanner';
import { FaqAccordion } from '@/components/shared/FaqAccordion';
import { DynamicIcon } from '@/components/shared/IconMap';
import { ResponsiveDataTable } from '@/components/shared/ResponsiveDataTable';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  buildBlogPostingNode,
  buildBreadcrumbNode,
  buildFaqNode,
  buildJsonLdGraph,
  buildWebPageNode,
  canonicalUrl,
} from '@/lib/seo/config';
import type { BlogArticle } from '@/types/seo';
import { ReadingProgressBar } from './ReadingProgressBar';
import { formatDisplayDate } from '@/lib/utils';

function countArticleWords(article: BlogArticle): number {
  const chunks: string[] = [
    article.title,
    article.intro,
    article.exampleBox.title,
    article.exampleBox.summary,
    ...article.exampleBox.steps,
  ];
  for (const sec of article.sections) {
    chunks.push(sec.heading, ...sec.paragraphs);
    if (sec.subsections) {
      for (const sub of sec.subsections) {
        chunks.push(sub.heading, ...sub.paragraphs);
      }
    }
  }
  if (article.faqs) {
    for (const faq of article.faqs) {
      chunks.push(faq.question, faq.answer);
    }
  }
  return chunks
    .join(' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function renderParagraphWithLinks(text: string) {
  const parts = text.split(/(\[[^\]]+\]\(\/[a-z0-9\-\/]+\))/g);
  if (parts.length === 1) return text;

  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\((\/[a-z0-9\-\/]+)\)$/);
    if (match) {
      return (
        <Link
          key={`${match[2]}-${index}`}
          href={match[2]}
          className="font-semibold text-[#0074BA] hover:underline"
        >
          {match[1]}
        </Link>
      );
    }
    return part;
  });
}

export function BlogArticleTemplate({ article }: { article: BlogArticle }) {
  const author = getAuthorForArticle(article);
  const category = getCategoryBySlug(article.relatedCategory);
  const relatedCalcs = article.relatedCalculators
    .map((slug) => getCalculatorBySlug(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const relatedPosts = article.relatedArticles
    .map((slug) => getBlogArticleBySlug(slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog/' },
    { label: article.title, href: `/blog/${article.slug}/` },
  ];

  const path = `/blog/${article.slug}/`;
  const pageUrl = canonicalUrl(path);

  const citations = article.officialSources.map((src) => ({
    title: src.title,
    publisher: src.publisher,
    url: src.url,
  }));

  const articleWordCount = countArticleWords(article);
  const hasFaqs = Boolean(article.faqs && article.faqs.length > 0);

  const schemaNodes = [
    buildWebPageNode({
      path,
      title: article.metaTitle,
      description: article.metaDescription,
      pageType: 'WebPage',
      dateModified: article.lastUpdated,
      breadcrumbId: `${pageUrl}#breadcrumb`,
      mainEntityId: `${pageUrl}#blogposting`,
      citations,
      primaryImage: {
        url: `/images/og/blog-${article.slug}.webp`,
        alt: `${article.title} — 2026/2027 UK NHS Guide`,
        width: 1200,
        height: 630,
      },
    }),
    buildBlogPostingNode({
      path,
      title: article.title,
      description: article.metaDescription,
      publishedDate: article.publishedDate,
      lastUpdated: article.lastUpdated,
      categoryLabel: article.categoryLabel,
      author: {
        name: author.name,
        url: author.url,
        type: author.type,
      },
      citations,
      keywords: article.keywords,
      wordCount: articleWordCount,
      image: {
        url: article.featuredImage.src,
        width: article.featuredImage.width,
        height: article.featuredImage.height,
        caption: article.featuredImage.caption,
      },
    }),
    buildBreadcrumbNode(breadcrumbs, path),
    ...(hasFaqs && article.faqs ? [buildFaqNode(article.faqs, path)] : []),
  ];

  const articleSchemaGraph = buildJsonLdGraph(...schemaNodes);

  return (
    <>
      <ReadingProgressBar targetId="blog-article-body" />
      <article id="blog-article-body" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        <JsonLd data={articleSchemaGraph} />

      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span>{article.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#2F3432] sm:text-3xl lg:text-4xl">
          {article.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
          <span>
            Written by:{' '}
            <Link
              href={author.url}
              className="font-semibold text-[#0074BA] hover:underline"
            >
              {author.name}
            </Link>
          </span>
          <span aria-hidden="true">·</span>
          <span>Published {formatDisplayDate(article.publishedDate)}</span>
          {article.lastUpdated && (
            <>
              <span aria-hidden="true">·</span>
              <span>Last updated {formatDisplayDate(article.lastUpdated)}</span>
            </>
          )}
        </div>
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          {article.intro}
        </p>
        <p className="mt-3 text-xs text-slate-500">{article.authorNote}</p>
      </header>

      <figure className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="relative aspect-video w-full bg-slate-100">
          <Image
            src={article.featuredImage.src}
            alt={article.featuredImage.alt}
            width={article.featuredImage.width}
            height={article.featuredImage.height}
            quality={75}
            priority
            fetchPriority="high"
            decoding="async"
            sizes="(max-width: 1024px) calc(100vw - 2rem), 1104px"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
        <figcaption className="border-t border-slate-100 px-4 py-2.5 text-xs text-slate-500">
          {article.featuredImage.caption}
        </figcaption>
      </figure>

      <AdSlot placement="below-intro" />

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 space-y-8 lg:col-span-8">
          {/* Table of contents */}
          <nav
            aria-label="Table of contents"
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              In This Guide
            </h2>
            <ul className="mt-2.5 space-y-1 text-sm sm:mt-3 sm:space-y-2">
              {article.sections.map((sec, idx) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="inline-flex min-h-[36px] items-center font-medium text-[#0074BA] hover:underline sm:min-h-0"
                  >
                    {String(idx + 1).padStart(2, '0')}. {sec.heading}
                  </a>
                </li>
              ))}
              {hasFaqs && (
                <li>
                  <a
                    href="#article-faqs"
                    className="inline-flex min-h-[36px] items-center font-medium text-[#0074BA] hover:underline sm:min-h-0"
                  >
                    {String(article.sections.length + 1).padStart(2, '0')}. Frequently Asked Questions
                  </a>
                </li>
              )}
            </ul>
          </nav>

          {article.sections.map((sec, idx) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-20 space-y-4">
              <h2 className="font-display text-xl font-bold tracking-tight text-[#2F3432] sm:text-2xl">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="text-sm leading-relaxed text-slate-700 sm:text-base">
                  {renderParagraphWithLinks(p)}
                </p>
              ))}

              {sec.subsections && sec.subsections.length > 0 && (
                <div className="space-y-4 pt-1">
                  {sec.subsections.map((sub) => (
                    <div key={sub.id} id={sub.id} className="scroll-mt-20 space-y-2.5">
                      <h3 className="font-display text-lg font-bold text-[#2F3432]">
                        {sub.heading}
                      </h3>
                      {sub.paragraphs.map((sp) => (
                        <p key={sp} className="text-sm leading-relaxed text-slate-700 sm:text-base">
                          {renderParagraphWithLinks(sp)}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              {sec.table && (
                <ResponsiveDataTable
                  caption={sec.table.caption}
                  headers={sec.table.headers}
                  rows={sec.table.rows}
                />
              )}

              {sec.links && sec.links.length > 0 && (
                <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                  {sec.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0074BA] hover:underline"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              )}

              {idx === 0 && <AdSlot placement="in-article" />}
            </section>
          ))}

          {/* Example Box */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="font-display text-xl font-bold text-[#2F3432]">
              {article.exampleBox.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{article.exampleBox.summary}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {article.exampleBox.steps.map((step) => (
                <li key={step} className="break-words font-mono text-xs sm:text-sm tabular-nums">
                  • {step}
                </li>
              ))}
            </ul>
          </section>

          {hasFaqs && article.faqs && (
            <FaqAccordion
              faqs={article.faqs}
              heading="Frequently Asked Questions"
              id="article-faqs"
            />
          )}

          <DisclaimerBanner />

          {/* Official sources */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-base font-bold text-[#2F3432]">
              Official References
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {article.officialSources.map((src) => (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-1.5 font-medium text-[#0074BA] hover:underline"
                  >
                    <span>{src.title} ({src.publisher})</span>
                    <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="min-w-0 space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-base font-bold text-[#2F3432]">
              Relevant Calculators
            </h2>
            <ul className="mt-3 divide-y divide-slate-100">
              {relatedCalcs.map((calc) => (
                <li key={calc.slug}>
                  <Link
                    href={`/${calc.slug}/`}
                    className="flex items-center justify-between gap-2 py-3 text-sm font-medium text-slate-700 hover:text-[#0074BA]"
                  >
                    <span className="flex items-center gap-2">
                      <DynamicIcon name={calc.iconName} className="h-4 w-4 text-[#0074BA]" />
                      <span>{calc.shortTitle}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            {category && (
              <Link
                href={`/${category.slug}/`}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0074BA] hover:underline"
              >
                <span>Explore all {category.title}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-base font-bold text-[#2F3432]">
              More NHS Guides
            </h2>
            <ul className="mt-3 space-y-3">
              {relatedPosts.map((post, idx) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="group flex items-start gap-3 rounded-lg border border-slate-100 p-2.5 transition-colors hover:border-slate-200 hover:bg-slate-50"
                  >
                    {idx < 2 && (
                      <div className="relative aspect-video w-20 shrink-0 overflow-hidden rounded bg-slate-100">
                        <Image
                          src={post.featuredImage.src}
                          alt={post.featuredImage.alt}
                          width={post.featuredImage.width}
                          height={post.featuredImage.height}
                          quality={75}
                          loading="lazy"
                          decoding="async"
                          sizes="80px"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#2F3432] group-hover:text-[#0074BA]">
                        {post.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">{post.readTime}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <AdSlot placement="end-of-content" className="mt-10" />
      </article>
    </>
  );
}
