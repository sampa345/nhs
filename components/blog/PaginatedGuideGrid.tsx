'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatDisplayDate } from '@/lib/utils';

export interface GuideCardItem {
  slug: string;
  title: string;
  excerpt: string;
  categoryLabel: string;
  readTime: string;
  publishedDate: string;
  lastUpdated: string;
  featuredImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

interface PaginatedGuideGridProps {
  items: GuideCardItem[];
  pageSize?: number;
  variant?: 'blog' | 'author' | 'compact';
  prioritizeFirst?: boolean;
}

export function PaginatedGuideGrid({
  items,
  pageSize = 4,
  variant = 'blog',
  prioritizeFirst = false,
}: PaginatedGuideGridProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const gridTopRef = useRef<HTMLDivElement>(null);

  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalItems);
  const visibleItems = items.slice(startIndex, endIndex);

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    if (clamped === safePage) return;
    setCurrentPage(clamped);
    if (gridTopRef.current) {
      const rect = gridTopRef.current.getBoundingClientRect();
      if (rect.top < 0) {
        gridTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const gridClassName =
    variant === 'compact'
      ? 'mt-4 grid grid-cols-1 gap-4 md:grid-cols-2'
      : 'mt-6 grid grid-cols-1 gap-6 md:grid-cols-2';

  const imageSizes =
    variant === 'compact'
      ? '(max-width: 768px) calc(100vw - 2rem), 540px'
      : '(max-width: 768px) calc(100vw - 2rem), 560px';

  return (
    <div ref={gridTopRef} className="scroll-mt-24">
      <div className={gridClassName}>
        {visibleItems.map((article, index) => {
          const isLcpImage = prioritizeFirst && safePage === 1 && index === 0;

          if (variant === 'compact') {
            return (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}/`}
                className="group overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-[#149777]"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                  <Image
                    src={article.featuredImage.src}
                    alt={article.featuredImage.alt}
                    width={article.featuredImage.width}
                    height={article.featuredImage.height}
                    quality={75}
                    loading="lazy"
                    decoding="async"
                    sizes={imageSizes}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs text-slate-500">
                    {article.categoryLabel} · {article.readTime} · Last verified{' '}
                    {formatDisplayDate(article.lastUpdated)}
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-[#2F3432] group-hover:text-[#149777]">
                    {article.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{article.excerpt}</p>
                </div>
              </Link>
            );
          }

          return (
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
                    quality={75}
                    priority={isLcpImage}
                    loading={isLcpImage ? undefined : 'lazy'}
                    fetchPriority={isLcpImage ? 'high' : undefined}
                    decoding="async"
                    sizes={imageSizes}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6 pb-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>{article.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    {variant === 'author' ? (
                      <>
                        <span>Published {formatDisplayDate(article.publishedDate)}</span>
                        {article.lastUpdated && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Updated {formatDisplayDate(article.lastUpdated)}</span>
                          </>
                        )}
                      </>
                    ) : (
                      <span>Last verified {formatDisplayDate(article.lastUpdated)}</span>
                    )}
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  {variant === 'author' ? (
                    <h3 className="mt-3 font-display text-xl font-bold text-[#2F3432] group-hover:text-[#0074BA]">
                      {article.title}
                    </h3>
                  ) : (
                    <h2 className="mt-3 font-display text-xl font-bold text-[#2F3432] group-hover:text-[#0074BA]">
                      {article.title}
                    </h2>
                  )}
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{article.excerpt}</p>
                </div>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 px-6 pb-6 text-sm font-semibold text-[#0074BA]">
                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {variant === 'author' ? `Read guide: ${article.title}` : 'Read full guide'}
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          );
        })}
      </div>

      {totalPages > 1 && (
        <nav
          aria-label="Guides pagination"
          className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row"
        >
          <p className="text-xs text-slate-500">
            Showing {startIndex + 1}–{endIndex} of {totalItems} guides (Page {safePage} of{' '}
            {totalPages})
          </p>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handlePageChange(safePage - 1)}
              disabled={safePage <= 1}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0074BA] hover:text-[#0074BA] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            {Array.from({ length: totalPages }, (_, idx) => {
              const pageNum = idx + 1;
              const isActive = pageNum === safePage;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => handlePageChange(pageNum)}
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={`Page ${pageNum}`}
                  className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'border-[#0074BA] bg-[#0074BA] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-[#0074BA] hover:text-[#0074BA]'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => handlePageChange(safePage + 1)}
              disabled={safePage >= totalPages}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0074BA] hover:text-[#0074BA] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
