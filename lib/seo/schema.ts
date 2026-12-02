import type { BreadcrumbItem } from '@/types/seo';
import type { FaqItem } from '@/types/calculator';
import { canonicalUrl, SITE_CONFIG } from './constants';

export const SCHEMA_IDS = {
  organization: `${SITE_CONFIG.domain}/#organization`,
  website: `${SITE_CONFIG.domain}/#website`,
} as const;

export type SchemaNode = Record<string, unknown>;

export function buildJsonLdGraph(...nodes: SchemaNode[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}

export function buildStandaloneSchema(node: SchemaNode) {
  return {
    '@context': 'https://schema.org',
    ...node,
  };
}

export function resolveAbsoluteAssetUrl(url: string): string {
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  return `${SITE_CONFIG.domain}${url.startsWith('/') ? url : `/${url}`}`;
}

export function buildOrganizationNode(): SchemaNode {
  const logoUrl = resolveAbsoluteAssetUrl('/android-chrome-512x512.png');
  return {
    '@type': 'Organization',
    '@id': SCHEMA_IDS.organization,
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.domain}/`,
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE_CONFIG.domain}/#logo`,
      url: logoUrl,
      contentUrl: logoUrl,
      width: 512,
      height: 512,
      caption: SITE_CONFIG.name,
    },
    description:
      'Independent UK NHS salary, pension, shift enhancement, leave, and tax calculator platform. Not affiliated with or endorsed by the NHS.',
    publishingPrinciples: canonicalUrl('/editorial-policy/'),
    email: SITE_CONFIG.email,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: SITE_CONFIG.email,
      areaServed: 'GB',
      availableLanguage: 'en-GB',
    },
  };
}

export function buildWebsiteNode(): SchemaNode {
  return {
    '@type': 'WebSite',
    '@id': SCHEMA_IDS.website,
    name: SITE_CONFIG.name,
    alternateName: 'NHSStaffCalculator.co.uk',
    url: `${SITE_CONFIG.domain}/`,
    description:
      'Free UK NHS pay, take-home salary, pension, shift enhancement, leave, and tax calculators for the 2026/2027 tax year.',
    publisher: {
      '@id': SCHEMA_IDS.organization,
    },
    inLanguage: 'en-GB',
  };
}

export interface SchemaCitation {
  title: string;
  publisher: string;
  url: string;
}

export interface SchemaAboutTerm {
  name: string;
  description: string;
}

export function buildWebPageNode({
  path,
  title,
  description,
  pageType = 'WebPage',
  dateModified,
  breadcrumbId,
  mainEntityId,
  aboutId,
  aboutTerm,
  primaryImage,
  relatedLinks,
  citations,
}: {
  path: string;
  title: string;
  description: string;
  pageType?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage';
  dateModified?: string;
  breadcrumbId?: string;
  mainEntityId?: string;
  aboutId?: string;
  aboutTerm?: SchemaAboutTerm;
  primaryImage?: {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  relatedLinks?: string[];
  citations?: SchemaCitation[];
}): SchemaNode {
  const url = canonicalUrl(path);
  return {
    '@type': pageType,
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: {
      '@id': SCHEMA_IDS.website,
    },
    publisher: {
      '@id': SCHEMA_IDS.organization,
    },
    ...(aboutId
      ? { about: { '@id': aboutId } }
      : aboutTerm
        ? {
            about: {
              '@type': 'DefinedTerm',
              '@id': `${url}#topic`,
              name: aboutTerm.name,
              description: aboutTerm.description,
            },
          }
        : {}),
    ...(mainEntityId ? { mainEntity: { '@id': mainEntityId } } : {}),
    ...(breadcrumbId ? { breadcrumb: { '@id': breadcrumbId } } : {}),
    ...(primaryImage
      ? {
          primaryImageOfPage: {
            '@type': 'ImageObject',
            '@id': `${url}#primaryimage`,
            url: resolveAbsoluteAssetUrl(primaryImage.url),
            contentUrl: resolveAbsoluteAssetUrl(primaryImage.url),
            ...(primaryImage.width ? { width: primaryImage.width } : {}),
            ...(primaryImage.height ? { height: primaryImage.height } : {}),
            ...(primaryImage.alt ? { caption: primaryImage.alt } : {}),
          },
        }
      : {}),
    ...(relatedLinks && relatedLinks.length > 0 ? { relatedLink: relatedLinks } : {}),
    ...(citations && citations.length > 0
      ? {
          citation: citations.map((src) => ({
            '@type': 'CreativeWork',
            name: src.title,
            url: src.url,
            publisher: {
              '@type': 'Organization',
              name: src.publisher,
            },
          })),
        }
      : {}),
    ...(dateModified ? { dateModified } : {}),
    reviewedBy: {
      '@type': 'Organization',
      name: `${SITE_CONFIG.name} Editorial & Payroll Review Team`,
      url: canonicalUrl('/editorial-policy/'),
    },
    inLanguage: 'en-GB',
  };
}

export function buildBreadcrumbNode(items: BreadcrumbItem[], path: string): SchemaNode {
  const url = canonicalUrl(path);
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: canonicalUrl(item.href),
    })),
  };
}

export function buildItemListNode({
  path,
  name,
  items,
}: {
  path: string;
  name: string;
  items: { name: string; path: string; description?: string }[];
}): SchemaNode {
  const url = canonicalUrl(path);
  return {
    '@type': 'ItemList',
    '@id': `${url}#itemlist`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: canonicalUrl(item.path),
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

export function buildWebApplicationNode({
  path,
  name,
  description,
  dateModified,
  applicationCategory = 'FinanceApplication',
  applicationSubCategory,
  imageUrl,
  featureList,
  keywords,
  aboutTerm,
  citations,
}: {
  path: string;
  name: string;
  description: string;
  dateModified?: string;
  applicationCategory?: 'FinanceApplication' | 'UtilitiesApplication';
  applicationSubCategory?: string;
  imageUrl?: string;
  featureList?: string[];
  keywords?: string[];
  aboutTerm?: SchemaAboutTerm;
  citations?: SchemaCitation[];
}): SchemaNode {
  const url = canonicalUrl(path);
  return {
    '@type': 'WebApplication',
    '@id': `${url}#webapp`,
    name,
    url,
    description,
    mainEntityOfPage: {
      '@id': `${url}#webpage`,
    },
    isPartOf: {
      '@id': SCHEMA_IDS.website,
    },
    applicationCategory,
    ...(applicationSubCategory ? { applicationSubCategory } : {}),
    softwareVersion: SITE_CONFIG.taxYearLabel,
    operatingSystem: 'All',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    ...(imageUrl
      ? {
          image: resolveAbsoluteAssetUrl(imageUrl),
          screenshot: resolveAbsoluteAssetUrl(imageUrl),
        }
      : {}),
    ...(featureList && featureList.length > 0 ? { featureList } : {}),
    ...(keywords && keywords.length > 0 ? { keywords: keywords.join(', ') } : {}),
    ...(aboutTerm
      ? {
          about: {
            '@id': `${url}#topic`,
          },
        }
      : {}),
    ...(citations && citations.length > 0
      ? {
          isBasedOn: citations.map((src) => ({
            '@type': 'CreativeWork',
            name: src.title,
            url: src.url,
          })),
        }
      : {}),
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'GBP',
      availability: 'https://schema.org/OnlineOnly',
    },
    creator: {
      '@id': SCHEMA_IDS.organization,
    },
    publisher: {
      '@id': SCHEMA_IDS.organization,
    },
    provider: {
      '@id': SCHEMA_IDS.organization,
    },
    ...(dateModified ? { dateModified } : {}),
    inLanguage: 'en-GB',
  };
}

export function buildHowToNode({
  path,
  name,
  description,
  steps,
  toolName,
  imageUrl,
}: {
  path: string;
  name: string;
  description: string;
  steps: string[];
  toolName?: string;
  imageUrl?: string;
}): SchemaNode {
  const url = canonicalUrl(path);
  return {
    '@type': 'HowTo',
    '@id': `${url}#howto`,
    name,
    description,
    isPartOf: {
      '@id': `${url}#webpage`,
    },
    ...(imageUrl
      ? {
          image: {
            '@type': 'ImageObject',
            url: resolveAbsoluteAssetUrl(imageUrl),
            width: 1200,
            height: 630,
          },
        }
      : {}),
    ...(toolName
      ? {
          tool: {
            '@type': 'HowToTool',
            name: toolName,
          },
        }
      : {}),
    totalTime: 'PT2M',
    inLanguage: 'en-GB',
    step: steps.map((text, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: `Step ${idx + 1}`,
      text,
      url: `${url}#how-to-use-step-${idx + 1}`,
    })),
  };
}

export function buildDatasetNode({
  path,
  name,
  description,
  dateModified,
  variableMeasured,
  citations,
}: {
  path: string;
  name: string;
  description: string;
  dateModified?: string;
  variableMeasured?: string[];
  citations?: SchemaCitation[];
}): SchemaNode {
  const url = canonicalUrl(path);
  return {
    '@type': 'Dataset',
    '@id': `${url}#dataset`,
    name,
    description,
    url: `${url}#reference-table`,
    isPartOf: {
      '@id': `${url}#webpage`,
    },
    isAccessibleForFree: true,
    license: canonicalUrl('/terms-and-conditions/'),
    creator: {
      '@id': SCHEMA_IDS.organization,
    },
    publisher: {
      '@id': SCHEMA_IDS.organization,
    },
    spatialCoverage: {
      '@type': 'Place',
      name: 'United Kingdom',
    },
    temporalCoverage: '2026-04-06/2027-04-05',
    ...(variableMeasured && variableMeasured.length > 0 ? { variableMeasured } : {}),
    ...(citations && citations.length > 0
      ? {
          isBasedOn: citations.map((src) => ({
            '@type': 'CreativeWork',
            name: src.title,
            url: src.url,
          })),
        }
      : {}),
    ...(dateModified ? { dateModified } : {}),
    inLanguage: 'en-GB',
  };
}

export function buildBlogNode({
  path,
  name,
  description,
  posts,
}: {
  path: string;
  name: string;
  description: string;
  posts: {
    title: string;
    path: string;
    publishedDate: string;
    lastUpdated: string;
    image?: {
      url: string;
      width: number;
      height: number;
    };
  }[];
}): SchemaNode {
  const url = canonicalUrl(path);
  return {
    '@type': 'Blog',
    '@id': `${url}#blog`,
    url,
    name,
    description,
    publisher: {
      '@id': SCHEMA_IDS.organization,
    },
    isPartOf: {
      '@id': SCHEMA_IDS.website,
    },
    inLanguage: 'en-GB',
    blogPost: posts.map((post) => {
      const postUrl = canonicalUrl(post.path);
      return {
        '@type': 'BlogPosting',
        '@id': `${postUrl}#blogposting`,
        url: postUrl,
        headline: post.title,
        datePublished: post.publishedDate,
        dateModified: post.lastUpdated,
        ...(post.image
          ? {
              image: {
                '@type': 'ImageObject',
                url: resolveAbsoluteAssetUrl(post.image.url),
                width: post.image.width,
                height: post.image.height,
              },
            }
          : {}),
        author: {
          '@type': 'Organization',
          name: `${SITE_CONFIG.name} Editorial Team`,
          url: canonicalUrl('/about/'),
        },
        publisher: {
          '@id': SCHEMA_IDS.organization,
        },
      };
    }),
  };
}

export function buildBlogPostingNode({
  path,
  title,
  description,
  publishedDate,
  lastUpdated,
  categoryLabel,
  image,
  citations,
}: {
  path: string;
  title: string;
  description: string;
  publishedDate: string;
  lastUpdated: string;
  categoryLabel: string;
  image?: {
    url: string;
    width: number;
    height: number;
    caption?: string;
  };
  citations?: SchemaCitation[];
}): SchemaNode {
  const url = canonicalUrl(path);
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#blogposting`,
    url,
    mainEntityOfPage: {
      '@id': `${url}#webpage`,
    },
    isPartOf: {
      '@id': `${canonicalUrl('/blog/')}#blog`,
    },
    headline: title,
    description,
    articleSection: categoryLabel,
    datePublished: publishedDate,
    dateModified: lastUpdated,
    ...(image
      ? {
          image: {
            '@type': 'ImageObject',
            url: resolveAbsoluteAssetUrl(image.url),
            width: image.width,
            height: image.height,
            ...(image.caption ? { caption: image.caption } : {}),
          },
        }
      : {}),
    author: {
      '@type': 'Organization',
      name: `${SITE_CONFIG.name} Editorial Team`,
      url: canonicalUrl('/about/'),
    },
    reviewedBy: {
      '@type': 'Organization',
      name: `${SITE_CONFIG.name} Editorial & Payroll Review Team`,
      url: canonicalUrl('/editorial-policy/'),
    },
    publisher: {
      '@id': SCHEMA_IDS.organization,
    },
    ...(citations && citations.length > 0
      ? {
          citation: citations.map((src) => ({
            '@type': 'CreativeWork',
            name: src.title,
            url: src.url,
            publisher: {
              '@type': 'Organization',
              name: src.publisher,
            },
          })),
        }
      : {}),
    inLanguage: 'en-GB',
  };
}

export function buildFaqNode(faqs: FaqItem[], path: string): SchemaNode {
  const url = canonicalUrl(path);
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    isPartOf: {
      '@id': `${url}#webpage`,
    },
    inLanguage: 'en-GB',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
