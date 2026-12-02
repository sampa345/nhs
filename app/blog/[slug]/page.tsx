import { notFound } from 'next/navigation';
import { BLOG_ARTICLES, getBlogArticleBySlug } from '@/data/articles';
import { BlogArticleTemplate } from '@/components/blog/BlogArticleTemplate';
import { buildPageMetadata } from '@/lib/seo/config';

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) return {};
  return buildPageMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/blog/${article.slug}/`,
    type: 'article',
    absoluteTitle: true,
    image: {
      url: `/images/og/blog-${article.slug}.webp`,
      alt: `${article.title} — 2026/2027 UK NHS Guide`,
      width: 1200,
      height: 630,
    },
  });
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) notFound();
  return <BlogArticleTemplate article={article} />;
}
