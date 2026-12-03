import type { Metadata } from 'next';

import { canonicalUrl, normalizeTrailingSlash, SITE_CONFIG } from './constants';

export { canonicalUrl, normalizeTrailingSlash, SITE_CONFIG };

export const DEFAULT_OG_IMAGE = {
  url: '/images/og/home.webp',
  alt: 'Free NHS Pay & Salary Calculators (2026/2027) — NHS Staff Calculator',
  width: 1200,
  height: 630,
} as const;

export function buildPageMetadata({
  title,
  description,
  path,
  type = 'website',
  image,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  image?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  absoluteTitle?: boolean;
}): Metadata {
  const url = canonicalUrl(path);
  const selectedImage = image ?? {
    url: DEFAULT_OG_IMAGE.url,
    alt: title,
    width: DEFAULT_OG_IMAGE.width,
    height: DEFAULT_OG_IMAGE.height,
  };
  const resolvedImageUrl = selectedImage.url.startsWith('http')
    ? selectedImage.url
    : `${SITE_CONFIG.domain}${selectedImage.url.startsWith('/') ? selectedImage.url : `/${selectedImage.url}`}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_CONFIG.name,
      locale: 'en_GB',
      type,
      images: [
        {
          url: resolvedImageUrl,
          alt: selectedImage.alt,
          width: selectedImage.width ?? DEFAULT_OG_IMAGE.width,
          height: selectedImage.height ?? DEFAULT_OG_IMAGE.height,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [
        {
          url: resolvedImageUrl,
          alt: selectedImage.alt,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export {
  SCHEMA_IDS,
  buildJsonLdGraph,
  buildStandaloneSchema,
  buildOrganizationNode,
  buildAuthorOrganizationNode,
  buildWebsiteNode,
  buildWebPageNode,
  buildBreadcrumbNode,
  buildItemListNode,
  buildWebApplicationNode,
  buildHowToNode,
  buildDatasetNode,
  buildBlogNode,
  buildBlogPostingNode,
  buildFaqNode,
} from './schema';
export {
  CALCULATOR_SCHEMA_PROFILES,
  getCalculatorSchemaProfile,
  buildCalculatorPageSchemaGraph,
} from './calculatorSchemas';


