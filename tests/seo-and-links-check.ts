import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ALL_CALCULATORS } from '../data/calculators';
import { CATEGORIES } from '../data/categories';
import { BLOG_ARTICLES } from '../data/articles';
import { AUTHORS, EDITORIAL_TEAM_AUTHOR, getArticlesByAuthorSlug, getAuthorForArticle } from '../data/authors';
import { HEADER_NAV_LINKS, HEADER_PRIMARY_CTA, FOOTER_COLUMNS } from '../data/navigation/links';
import { AD_CONFIGURATION } from '../components/shared/AdSlot';
import sitemap from '../app/sitemap';
import { CANONICAL_ROUTE_PATHS, getSitemapRouteEntries, isValidW3cDate } from '../lib/seo/routes';

const EXPECTED_CALCULATOR_SLUGS = [
  'nhs-pay-calculator',
  'nhs-salary-calculator',
  'nhs-band-calculator',
  'nhs-pay-rise-calculator',
  'nhs-pension-calculator',
  'nhs-pension-contribution-calculator',
  'nhs-overtime-calculator',
  'nhs-unsocial-hours-calculator',
  'nhs-bank-holiday-pay-calculator',
  'nhs-annual-leave-calculator',
  'nhs-sick-pay-calculator',
  'nhs-maternity-pay-calculator',
  'nhs-paternity-pay-calculator',
  'nhs-redundancy-pay-calculator',
  'nhs-tax-calculator',
  'nhs-national-insurance-calculator',
  'nhs-salary-sacrifice-calculator',
  'nhs-student-loan-calculator',
];

assert.equal(ALL_CALCULATORS.length, 18, 'Expected 18 calculators');
for (const slug of EXPECTED_CALCULATOR_SLUGS) {
  assert.ok(ALL_CALCULATORS.some((c) => c.slug === slug), `Missing calculator data: ${slug}`);
  assert.ok(
    fs.existsSync(path.join(process.cwd(), 'app', slug, 'page.tsx')),
    `Missing route file: app/${slug}/page.tsx`
  );
}

for (const cat of CATEGORIES) {
  assert.ok(
    fs.existsSync(path.join(process.cwd(), 'app', cat.slug, 'page.tsx')),
    `Missing category route: app/${cat.slug}/page.tsx`
  );
}

const validPaths = CANONICAL_ROUTE_PATHS;

for (const link of [
  ...HEADER_NAV_LINKS,
  HEADER_PRIMARY_CTA,
  ...FOOTER_COLUMNS.flatMap((c) => c.links.map((l) => ({ label: l.label, href: l.href }))),
]) {
  assert.ok(validPaths.has(link.href), `Broken navigation link: ${link.href}`);
}

const footerHrefSet = new Set<string>(FOOTER_COLUMNS.flatMap((c) => c.links.map((l) => l.href)));
for (const slug of EXPECTED_CALCULATOR_SLUGS) {
  assert.ok(footerHrefSet.has(`/${slug}/`), `Calculator missing from FOOTER_COLUMNS: /${slug}/`);
}
const leaveColumn = FOOTER_COLUMNS.find((c) => c.heading === 'Leave & Guides');
assert.ok(leaveColumn, 'Missing Leave & Guides footer column');
assert.ok(
  leaveColumn.links.some((l) => l.href === '/nhs-paternity-pay-calculator/' && l.label === 'NHS Paternity Pay'),
  'NHS Paternity Pay link missing under Leave & Guides footer column'
);

assert.equal(AD_CONFIGURATION.enabled, false, 'AD_CONFIGURATION.enabled must be false until verified AdSense is active');
assert.equal(AD_CONFIGURATION.showPlaceholderLabel, false, 'AD_CONFIGURATION.showPlaceholderLabel must be false');
const adsTxtContent = fs.readFileSync(path.join(process.cwd(), 'public', 'ads.txt'), 'utf8');
assert.ok(!adsTxtContent.includes('pub-0000000000000000'), 'Dummy publisher ID must be removed from public/ads.txt');

for (const calc of ALL_CALCULATORS) {
  assert.ok(
    calc.metaTitle.length >= 30 && calc.metaTitle.length <= 60,
    `Calculator ${calc.slug} metaTitle length must be 30–60 chars (got ${calc.metaTitle.length}: "${calc.metaTitle}")`
  );
  assert.ok(
    calc.metaDescription.length >= 120 && calc.metaDescription.length <= 160,
    `Calculator ${calc.slug} metaDescription length must be 120–160 chars (got ${calc.metaDescription.length})`
  );
  assert.ok(
    calc.faqs.length >= 3,
    `Calculator ${calc.slug} must have at least 3 FAQs (got ${calc.faqs.length})`
  );
  assert.ok(
    calc.howItWorks.length >= 2,
    `Calculator ${calc.slug} must have at least 2 howItWorks paragraphs (got ${calc.howItWorks.length})`
  );
  assert.ok(
    calc.referenceTable && calc.referenceTable.rows.length >= 2,
    `Calculator ${calc.slug} must include a 2026/27 referenceTable`
  );
  for (const rel of calc.relatedCalculators) {
    assert.ok(validPaths.has(`/${rel}/`), `Broken related calculator link on ${calc.slug}: ${rel}`);
  }
  for (const guide of calc.relatedGuides) {
    assert.ok(validPaths.has(`/blog/${guide}/`), `Broken related guide on ${calc.slug}: ${guide}`);
  }
}

import {
  buildBlogNode,
  buildBlogPostingNode,
  buildBreadcrumbNode,
  buildCalculatorPageSchemaGraph,
  buildFaqNode,
  buildItemListNode,
  buildJsonLdGraph,
  buildOrganizationNode,
  buildAuthorOrganizationNode,
  buildStandaloneSchema,
  buildWebApplicationNode,
  buildWebPageNode,
  buildWebsiteNode,
  canonicalUrl,
  DEFAULT_OG_IMAGE,
  SCHEMA_IDS,
  SITE_CONFIG,
} from '../lib/seo/config';
import type { SchemaNode } from '../lib/seo/schema';

for (const cat of CATEGORIES) {
  assert.ok(
    cat.metaTitle.length >= 30 && cat.metaTitle.length <= 60,
    `Category ${cat.slug} metaTitle length must be 30–60 chars (got ${cat.metaTitle.length}: "${cat.metaTitle}")`
  );
}

for (const article of BLOG_ARTICLES) {
  assert.ok(
    article.metaTitle.length >= 30 && article.metaTitle.length <= 60,
    `Article ${article.slug} metaTitle length must be 30–60 chars (got ${article.metaTitle.length}: "${article.metaTitle}")`
  );
  assert.ok(validPaths.has(`/${article.relatedCategory}/`), `Broken category on ${article.slug}`);
  for (const calc of article.relatedCalculators) {
    assert.ok(validPaths.has(`/${calc}/`), `Broken calculator link on ${article.slug}: ${calc}`);
  }
  for (const rel of article.relatedArticles) {
    assert.ok(validPaths.has(`/blog/${rel}/`), `Broken article link on ${article.slug}: ${rel}`);
  }
}

function assertValidGraph(label: string, graph: { '@context': string; '@graph': SchemaNode[] }, expectedTypes: string[]) {
  assert.equal(graph['@context'], 'https://schema.org', `${label}: invalid @context`);
  const ids = new Set<string>();
  const types = new Set<string>();
  const serialized = JSON.stringify(graph);

  assert.ok(!serialized.includes('SearchAction'), `${label}: unexpected deprecated SearchAction`);
  assert.ok(!serialized.includes('AggregateRating'), `${label}: unexpected AggregateRating`);
  assert.ok(!serialized.includes('"Review"'), `${label}: unexpected fake Review`);

  for (const node of graph['@graph']) {
    const id = node['@id'];
    const type = node['@type'];
    assert.equal(typeof id, 'string', `${label}: node missing string @id`);
    assert.ok((id as string).startsWith(SITE_CONFIG.domain), `${label}: @id must use canonical domain: ${id}`);
    assert.ok(!ids.has(id as string), `${label}: duplicate @id detected: ${id}`);
    ids.add(id as string);
    if (typeof type === 'string') types.add(type);
  }

  for (const t of expectedTypes) {
    assert.ok(types.has(t), `${label}: missing expected @type "${t}"`);
  }
}

// 1. Root Organization + WebSite & Homepage Standalone Schemas
const rootOrgSchema = buildStandaloneSchema(buildOrganizationNode());
const rootWebsiteSchema = buildStandaloneSchema(buildWebsiteNode());
assert.equal(rootOrgSchema['@context'], 'https://schema.org');
assert.equal(rootWebsiteSchema['@context'], 'https://schema.org');

const rootGraph = buildJsonLdGraph(buildOrganizationNode(), buildWebsiteNode());
assertValidGraph('RootLayout', rootGraph, ['Organization', 'WebSite']);
assert.equal(rootGraph['@graph'][0]['@id'], SCHEMA_IDS.organization);
assert.equal(rootGraph['@graph'][1]['@id'], SCHEMA_IDS.website);
assert.equal(rootGraph['@graph'][1].alternateName, 'NHSStaffCalculators.co.uk');
assert.equal(
  (rootGraph['@graph'][0].logo as Record<string, unknown>)['@type'],
  'ImageObject',
  'Organization logo must be an ImageObject'
);

const homeGraph = buildJsonLdGraph(
  buildWebPageNode({
    path: '/',
    title: 'NHS Pay & Salary Calculators 2026/27 | NHS Staff Calculator',
    description: 'Homepage description',
    pageType: 'WebPage',
    aboutId: SCHEMA_IDS.organization,
    mainEntityId: `${canonicalUrl('/')}#itemlist`,
    primaryImage: DEFAULT_OG_IMAGE,
  }),
  buildItemListNode({
    path: '/',
    name: 'Free UK NHS Pay, Pension, Shift, Leave & Tax Calculators (2026/2027)',
    items: ALL_CALCULATORS.map((c) => ({ name: c.shortTitle, path: `/${c.slug}/`, description: c.shortDescription })),
  })
);
assertValidGraph('Homepage', homeGraph, ['WebPage', 'ItemList']);
assert.ok(!homeGraph['@graph'].some((n) => n['@type'] === 'FAQPage'), 'Homepage must not emit FAQPage for collapsed/non-eligible content');
assert.ok(!homeGraph['@graph'].some((n) => n['@type'] === 'BreadcrumbList'), 'Homepage must not emit BreadcrumbList without visible breadcrumbs');

// 2. Category Hubs
for (const cat of CATEGORIES) {
  const catCalcs = ALL_CALCULATORS.filter((c) => c.category === cat.slug);
  const p = `/${cat.slug}/`;
  const url = canonicalUrl(p);
  const catGraph = buildJsonLdGraph(
    buildWebPageNode({
      path: p,
      title: cat.metaTitle,
      description: cat.metaDescription,
      pageType: 'CollectionPage',
      breadcrumbId: `${url}#breadcrumb`,
      mainEntityId: `${url}#itemlist`,
      aboutId: SCHEMA_IDS.organization,
      primaryImage: {
        url: `/images/og/${cat.slug}.webp`,
        alt: cat.title,
        width: 1200,
        height: 630,
      },
    }),
    buildBreadcrumbNode(
      [
        { label: 'Home', href: '/' },
        { label: cat.title, href: p },
      ],
      p
    ),
    buildItemListNode({
      path: p,
      name: cat.title,
      items: catCalcs.map((c) => ({ name: c.shortTitle, path: `/${c.slug}/`, description: c.shortDescription })),
    }),
    buildFaqNode(cat.faqs, p)
  );
  assertValidGraph(`Category:${cat.slug}`, catGraph, ['CollectionPage', 'BreadcrumbList', 'ItemList', 'FAQPage']);
}

// 3. Individual Calculators (Page-Specific Schema Graph Verification)
const seenSubCategories = new Set<string>();
const seenTopicNames = new Set<string>();
for (const calc of ALL_CALCULATORS) {
  const p = `/${calc.slug}/`;
  const url = canonicalUrl(p);
  const category = CATEGORIES.find((c) => c.slug === calc.category);
  const calcGraph = buildCalculatorPageSchemaGraph(calc, category);
  assertValidGraph(`Calculator:${calc.slug}`, calcGraph, [
    'WebPage',
    'BreadcrumbList',
    'WebApplication',
    'HowTo',
    'Dataset',
    'FAQPage',
  ]);

  const webPageNode = calcGraph['@graph'].find((n) => n['@type'] === 'WebPage')!;
  const webAppNode = calcGraph['@graph'].find((n) => n['@type'] === 'WebApplication')!;
  const howToNode = calcGraph['@graph'].find((n) => n['@type'] === 'HowTo')!;
  const datasetNode = calcGraph['@graph'].find((n) => n['@type'] === 'Dataset')!;

  assert.equal(webPageNode['@id'], `${url}#webpage`);
  assert.equal(webAppNode['@id'], `${url}#webapp`);
  assert.equal(howToNode['@id'], `${url}#howto`);
  assert.equal(datasetNode['@id'], `${url}#dataset`);
  assert.deepEqual(webAppNode.mainEntityOfPage, { '@id': `${url}#webpage` });
  assert.equal(webAppNode.image, `${SITE_CONFIG.domain}/images/og/${calc.slug}.webp`);
  assert.equal(webAppNode.screenshot, `${SITE_CONFIG.domain}/images/og/${calc.slug}.webp`);
  assert.equal(
    (webPageNode.primaryImageOfPage as Record<string, unknown>).url,
    `${SITE_CONFIG.domain}/images/og/${calc.slug}.webp`
  );
  assert.equal(
    (howToNode.image as Record<string, unknown> | undefined)?.url,
    `${SITE_CONFIG.domain}/images/og/${calc.slug}.webp`
  );
  assert.equal(datasetNode.isAccessibleForFree, true, `${calc.slug} Dataset must be free`);
  assert.ok(String(datasetNode.description ?? '').length >= 50, `${calc.slug} Dataset description >= 50 chars`);

  const subCat = String(webAppNode.applicationSubCategory ?? '');
  assert.ok(subCat.length > 0, `${calc.slug} missing page-specific applicationSubCategory`);
  assert.ok(!seenSubCategories.has(subCat), `Duplicate applicationSubCategory: ${subCat}`);
  seenSubCategories.add(subCat);

  const topicName = String((webPageNode.about as Record<string, unknown> | undefined)?.name ?? '');
  assert.ok(topicName.length > 0, `${calc.slug} missing page-specific about.name`);
  assert.ok(!seenTopicNames.has(topicName), `Duplicate page topic name: ${topicName}`);
  seenTopicNames.add(topicName);

  assert.ok(Array.isArray(webAppNode.featureList) && webAppNode.featureList.length >= 3, `${calc.slug} missing featureList`);
  assert.ok(typeof webAppNode.keywords === 'string' && webAppNode.keywords.length > 10, `${calc.slug} missing keywords`);

  const howToTool = howToNode.tool as Record<string, unknown> | undefined;
  assert.equal(howToTool?.['@type'], 'HowToTool', `${calc.slug} HowTo.tool must have @type "HowToTool"`);
  assert.equal(typeof howToTool?.name, 'string', `${calc.slug} HowToTool missing name`);
  assert.ok(String(howToTool?.name ?? '').length > 0, `${calc.slug} HowToTool name must be non-empty`);

  const steps = howToNode.step as Array<Record<string, unknown>> | undefined;
  assert.ok(Array.isArray(steps) && steps.length >= 2, `${calc.slug} missing HowTo steps`);
  steps.forEach((step, idx) => {
    assert.equal(step['@type'], 'HowToStep', `${calc.slug} step ${idx + 1} must be HowToStep`);
    assert.ok(typeof step.name === 'string' && step.name.length > 0, `${calc.slug} step ${idx + 1} missing name`);
    assert.ok(typeof step.text === 'string' && step.text.length > 0, `${calc.slug} step ${idx + 1} missing text`);
    assert.equal(step.url, `${url}#how-to-use-step-${idx + 1}`, `${calc.slug} step ${idx + 1} invalid url`);
  });
}

// 4. Blog Index + Blog Articles
const blogGraph = buildJsonLdGraph(
  buildWebPageNode({
    path: '/blog/',
    title: 'NHS Pay & Pension Guides 2026/27 | NHS Staff Calculator',
    description: 'Guides',
    pageType: 'CollectionPage',
    breadcrumbId: `${canonicalUrl('/blog/')}#breadcrumb`,
    mainEntityId: `${canonicalUrl('/blog/')}#blog`,
  }),
  buildBlogNode({
    path: '/blog/',
    name: 'NHS Staff Calculator Blog',
    description: 'Guides',
    posts: BLOG_ARTICLES.map((a) => ({
      title: a.title,
      path: `/blog/${a.slug}/`,
      publishedDate: a.publishedDate,
      lastUpdated: a.lastUpdated,
      image: { url: a.featuredImage.src, width: a.featuredImage.width, height: a.featuredImage.height },
    })),
  }),
  buildBreadcrumbNode(
    [
      { label: 'Home', href: '/' },
      { label: 'Blog', href: '/blog/' },
    ],
    '/blog/'
  )
);
assertValidGraph('BlogIndex', blogGraph, ['CollectionPage', 'Blog', 'BreadcrumbList']);

for (const article of BLOG_ARTICLES) {
  const p = `/blog/${article.slug}/`;
  const url = canonicalUrl(p);
  const postGraph = buildJsonLdGraph(
    buildWebPageNode({
      path: p,
      title: article.metaTitle,
      description: article.metaDescription,
      pageType: 'WebPage',
      dateModified: article.lastUpdated,
      breadcrumbId: `${url}#breadcrumb`,
      mainEntityId: `${url}#blogposting`,
    }),
    buildBlogPostingNode({
      path: p,
      title: article.title,
      description: article.metaDescription,
      publishedDate: article.publishedDate,
      lastUpdated: article.lastUpdated,
      categoryLabel: article.categoryLabel,
      image: {
        url: article.featuredImage.src,
        width: article.featuredImage.width,
        height: article.featuredImage.height,
        caption: article.featuredImage.caption,
      },
    }),
    buildBreadcrumbNode(
      [
        { label: 'Home', href: '/' },
        { label: 'Blog', href: '/blog/' },
        { label: article.title, href: p },
      ],
      p
    )
  );
  assertValidGraph(`BlogPost:${article.slug}`, postGraph, ['WebPage', 'BlogPosting', 'BreadcrumbList']);
  const blogPostingNode = postGraph['@graph'].find((n) => n['@type'] === 'BlogPosting')!;
  const resolvedAuthor = getAuthorForArticle(article);
  assert.equal(
    (blogPostingNode.author as Record<string, unknown>).url,
    canonicalUrl(resolvedAuthor.url),
    `BlogPost:${article.slug} author.url must match author profile URL`
  );
  assert.equal(
    (blogPostingNode.author as Record<string, unknown>).name,
    resolvedAuthor.name,
    `BlogPost:${article.slug} author.name must match author name`
  );
}

// 4b. Author Directory + Author Profile Pages
const authorDirectoryGraph = buildJsonLdGraph(
  buildWebPageNode({
    path: '/authors/',
    title: 'Authors | NHS Staff Calculator',
    description: 'Author directory',
    pageType: 'CollectionPage',
    breadcrumbId: `${canonicalUrl('/authors/')}#breadcrumb`,
    mainEntityId: `${canonicalUrl('/authors/')}#itemlist`,
  }),
  buildItemListNode({
    path: '/authors/',
    name: 'NHS Staff Calculator Authors',
    items: AUTHORS.map((a) => ({ name: a.name, path: a.url, description: a.description })),
  }),
  buildBreadcrumbNode(
    [
      { label: 'Home', href: '/' },
      { label: 'Authors', href: '/authors/' },
    ],
    '/authors/'
  )
);
assertValidGraph('AuthorDirectory', authorDirectoryGraph, ['CollectionPage', 'ItemList', 'BreadcrumbList']);

const editorialProfileUrl = canonicalUrl(EDITORIAL_TEAM_AUTHOR.url);
const editorialProfileGraph = buildJsonLdGraph(
  buildWebPageNode({
    path: EDITORIAL_TEAM_AUTHOR.url,
    title: `${EDITORIAL_TEAM_AUTHOR.name} | Authors`,
    description: EDITORIAL_TEAM_AUTHOR.description,
    pageType: 'ProfilePage',
    dateModified: EDITORIAL_TEAM_AUTHOR.lastUpdated,
    breadcrumbId: `${editorialProfileUrl}#breadcrumb`,
    mainEntityId: `${editorialProfileUrl}#organization`,
  }),
  buildAuthorOrganizationNode(EDITORIAL_TEAM_AUTHOR),
  buildBreadcrumbNode(
    [
      { label: 'Home', href: '/' },
      { label: 'Authors', href: '/authors/' },
      { label: EDITORIAL_TEAM_AUTHOR.name, href: EDITORIAL_TEAM_AUTHOR.url },
    ],
    EDITORIAL_TEAM_AUTHOR.url
  )
);
assertValidGraph('AuthorProfile:editorial-team', editorialProfileGraph, [
  'ProfilePage',
  'Organization',
  'BreadcrumbList',
]);
const profileOrgNode = editorialProfileGraph['@graph'].find((n) => n['@type'] === 'Organization')!;
assert.equal(profileOrgNode.name, 'NHS Staff Calculator Editorial Team');
assert.equal(profileOrgNode.url, canonicalUrl('/authors/nhs-staff-calculator-editorial-team/'));
assert.equal(
  getArticlesByAuthorSlug(EDITORIAL_TEAM_AUTHOR.slug).length,
  BLOG_ARTICLES.length,
  'All default articles must appear on the Editorial Team profile'
);

// 5. Important Governance Pages
for (const page of [
  { path: '/about/', type: 'AboutPage' as const },
  { path: '/contact/', type: 'ContactPage' as const },
  { path: '/privacy-policy/', type: 'WebPage' as const },
  { path: '/cookie-policy/', type: 'WebPage' as const },
  { path: '/terms-and-conditions/', type: 'WebPage' as const },
  { path: '/disclaimer/', type: 'WebPage' as const },
  { path: '/editorial-policy/', type: 'WebPage' as const },
]) {
  const graph = buildJsonLdGraph(
    buildWebPageNode({
      path: page.path,
      title: page.path,
      description: 'Governance page',
      pageType: page.type,
      breadcrumbId: `${canonicalUrl(page.path)}#breadcrumb`,
    }),
    buildBreadcrumbNode(
      [
        { label: 'Home', href: '/' },
        { label: page.path, href: page.path },
      ],
      page.path
    )
  );
  assertValidGraph(`Governance:${page.path}`, graph, [page.type, 'BreadcrumbList']);
}

// 6. Centralized Route Registry & XML Sitemap Validation
assert.equal(SITE_CONFIG.domain, 'https://nhsstaffcalculators.co.uk', 'SITE_CONFIG.domain must be lowercase');
const routeEntries = getSitemapRouteEntries();
const sitemapEntries = sitemap();

assert.equal(routeEntries.length, 40, `Expected 40 canonical routes, got ${routeEntries.length}`);
assert.equal(sitemapEntries.length, 40, `Expected 40 sitemap URLs, got ${sitemapEntries.length}`);

const seenUrls = new Set<string>();
for (const entry of sitemapEntries) {
  assert.ok(!seenUrls.has(entry.url), `Duplicate sitemap URL: ${entry.url}`);
  seenUrls.add(entry.url);

  const parsed = new URL(entry.url);
  assert.equal(parsed.protocol, 'https:', `Sitemap URL must use HTTPS: ${entry.url}`);
  assert.equal(parsed.hostname, 'nhsstaffcalculators.co.uk', `Sitemap URL must use lowercase domain: ${entry.url}`);
  assert.ok(parsed.pathname.endsWith('/'), `Sitemap URL must preserve trailing slash: ${entry.url}`);
  assert.ok(validPaths.has(parsed.pathname), `Sitemap URL path missing from centralized registry: ${parsed.pathname}`);

  if (!parsed.pathname.startsWith('/blog/') || parsed.pathname === '/blog/') {
    const pageFile =
      parsed.pathname === '/'
        ? path.join(process.cwd(), 'app', 'page.tsx')
        : path.join(process.cwd(), 'app', parsed.pathname.replace(/^\/|\/$/g, ''), 'page.tsx');
    assert.ok(fs.existsSync(pageFile), `Missing App Router page file for sitemap route: ${pageFile}`);
  } else {
    const slug = parsed.pathname.replace(/^\/blog\/|\/$/g, '');
    assert.ok(BLOG_ARTICLES.some((a) => a.slug === slug), `Missing blog article data for sitemap route: ${slug}`);
  }

  if (entry.lastModified !== undefined) {
    const lastModStr =
      entry.lastModified instanceof Date ? entry.lastModified.toISOString() : String(entry.lastModified);
    assert.ok(isValidW3cDate(lastModStr), `Invalid W3C lastModified date on ${entry.url}: ${lastModStr}`);
  }

  assert.ok(
    ['daily', 'weekly', 'monthly', 'yearly'].includes(String(entry.changeFrequency)),
    `Unexpected changeFrequency on ${entry.url}: ${entry.changeFrequency}`
  );
  assert.ok(
    typeof entry.priority === 'number' && entry.priority >= 0 && entry.priority <= 1,
    `Invalid priority on ${entry.url}: ${entry.priority}`
  );
}

assert.ok(!seenUrls.has(`${SITE_CONFIG.domain}/not-found/`), 'Error page must not be included in sitemap');
for (const removedSlug of [
  'nhs-salary-after-tax-calculator',
  'nhs-hourly-pay-calculator',
  'nhs-take-home-pay-calculator',
  'nhs-part-time-pay-calculator',
  'nhs-pension-tax-relief-calculator',
  'nhs-pension-take-home-pay-calculator',
  'nhs-night-shift-pay-calculator',
  'nhs-weekend-pay-calculator',
  'nhs-holiday-entitlement-calculator',
]) {
  assert.ok(
    !seenUrls.has(`${SITE_CONFIG.domain}/${removedSlug}/`),
    `Removed calculator must not be included in sitemap: ${removedSlug}`
  );
}

// 7. Unique 1200x630 WebP Open Graph Image Assets & Metadata Verification
assert.equal(DEFAULT_OG_IMAGE.url, '/images/og/home.webp');
assert.equal(DEFAULT_OG_IMAGE.width, 1200);
assert.equal(DEFAULT_OG_IMAGE.height, 630);

const EXPECTED_OG_FILES = new Map<string, string>([
  ['/', 'home.webp'],
  ['/blog/', 'blog.webp'],
  ['/about/', 'about.webp'],
  ['/contact/', 'contact.webp'],
  ['/disclaimer/', 'disclaimer.webp'],
  ['/editorial-policy/', 'editorial-policy.webp'],
  ['/privacy-policy/', 'privacy-policy.webp'],
  ['/terms-and-conditions/', 'terms-and-conditions.webp'],
  ...CATEGORIES.map((cat): [string, string] => [`/${cat.slug}/`, `${cat.slug}.webp`]),
  ...ALL_CALCULATORS.map((calc): [string, string] => [`/${calc.slug}/`, `${calc.slug}.webp`]),
  ...BLOG_ARTICLES.map((article): [string, string] => [`/blog/${article.slug}/`, `blog-${article.slug}.webp`]),
]);

assert.equal(EXPECTED_OG_FILES.size, 37, 'Expected 37 unique OG image mappings');
const uniqueOgFilenames = new Set(EXPECTED_OG_FILES.values());
assert.equal(uniqueOgFilenames.size, 37, 'Every canonical route must map to a unique OG image filename');

for (const [routePath, ogFilename] of EXPECTED_OG_FILES.entries()) {
  assert.ok(validPaths.has(routePath), `OG mapping route missing from canonical routes: ${routePath}`);
  const diskPath = path.join(process.cwd(), 'public', 'images', 'og', ogFilename);
  assert.ok(fs.existsSync(diskPath), `Missing generated OG image on disk: ${diskPath}`);
  const stat = fs.statSync(diskPath);
  assert.ok(stat.size > 10_000, `OG image appears empty or corrupt (${stat.size} bytes): ${diskPath}`);
}

// 8. Verify public/llms.txt exists and includes all 18 calculators
const llmsTxtPath = path.join(process.cwd(), 'public', 'llms.txt');
assert.ok(fs.existsSync(llmsTxtPath), 'Missing public/llms.txt file');
const llmsTxtContent = fs.readFileSync(llmsTxtPath, 'utf8');
for (const calc of ALL_CALCULATORS) {
  assert.ok(
    llmsTxtContent.includes(`/${calc.slug}/`),
    `Calculator /${calc.slug}/ missing from public/llms.txt`
  );
}
for (const article of BLOG_ARTICLES) {
  assert.ok(
    llmsTxtContent.includes(`/blog/${article.slug}/`),
    `Blog article /blog/${article.slug}/ missing from public/llms.txt`
  );
}

console.log(
  `SEO, Internal Link, Sitemap, JSON-LD Schema & OG Image Integrity Passed: ${validPaths.size} canonical routes verified.`
);
