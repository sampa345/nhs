import type { FaqItem } from './calculator';

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  subsections?: {
    id: string;
    heading: string;
    paragraphs: string[];
  }[];
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  links?: { label: string; href: string }[];
}

export interface AuthorProfile {
  name: string;
  slug: string;
  url: string;
  type: 'Organization' | 'Person';
  description: string;
  fullDescription: string[];
  logo?: {
    url: string;
    displayUrl: string;
    alt: string;
    width: number;
    height: number;
  };
  focusAreas: string[];
  editorialStandards: string[];
  independentReviewNote: string;
  officialSourcesNote: string;
  officialSources: {
    title: string;
    publisher: string;
    url: string;
  }[];
  lastUpdated: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword?: string;
  keywords?: string[];
  excerpt: string;
  publishedDate: string;
  lastUpdated: string;
  readTime: string;
  categoryLabel: string;
  authorSlug?: string;
  authorNote: string;
  featuredImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
  };
  intro: string;
  sections: ArticleSection[];
  exampleBox: {
    title: string;
    summary: string;
    steps: string[];
  };
  faqs?: FaqItem[];
  relatedCalculators: string[];
  relatedCategory: string;
  relatedArticles: string[];
  officialSources: {
    title: string;
    publisher: string;
    url: string;
  }[];
}

