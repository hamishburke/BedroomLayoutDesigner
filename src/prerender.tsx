// Runs at build time only (see scripts/prerender.mjs). Turns the content in
// src/content into complete HTML pages plus robots.txt, sitemap.xml and llms.txt.
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import RouteExperience from './RouteExperience';
import GuidePage from './components/GuidePage';
import PageHead from './components/PageHead';
import { GUIDES, type Block, type Guide } from './content/guides';
import { LANDING_FACTS, LANDING_FAQ_ITEMS, LANDING_STEPS } from './content/landingContent';
import { HOME_META, PLANNER_META, SITE, absoluteUrl } from './content/site';

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
const plainText = (text: string): string => text.replace(LINK, '$1');
const absoluteLinks = (text: string): string =>
  text.replace(LINK, (_, label: string, href: string) => `[${label}](${absoluteUrl(href)})`);

const ID = {
  website: absoluteUrl('/#website'),
  app: absoluteUrl('/#app'),
  creator: `${SITE.creator.url}#person`,
};

const creator = { '@type': 'Person', '@id': ID.creator, name: SITE.creator.name, url: SITE.creator.url };

const website = {
  '@type': 'WebSite',
  '@id': ID.website,
  name: SITE.name,
  alternateName: SITE.alternateName,
  url: absoluteUrl('/'),
  inLanguage: 'en',
  publisher: { '@id': ID.creator },
};

const webApplication = {
  '@type': 'WebApplication',
  '@id': ID.app,
  name: SITE.name,
  alternateName: SITE.alternateName,
  url: absoluteUrl('/app'),
  description: SITE.summary,
  applicationCategory: 'DesignApplication',
  operatingSystem: 'Any',
  browserRequirements: 'Requires JavaScript',
  image: absoluteUrl(SITE.image),
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  featureList: LANDING_FACTS.map((fact) => `${fact.term}: ${plainText(fact.detail)}`),
  license: 'https://opensource.org/license/mit',
  sameAs: [SITE.repository],
  creator: { '@id': ID.creator },
};

const faqPage = {
  '@type': 'FAQPage',
  '@id': absoluteUrl('/#faq'),
  isPartOf: { '@id': ID.website },
  mainEntity: LANDING_FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: plainText(item.answer) },
  })),
};

const guideSchema = (guide: Guide) => [
  {
    '@type': 'Article',
    '@id': `${absoluteUrl(guide.path)}#article`,
    headline: guide.heading,
    description: guide.description,
    url: absoluteUrl(guide.path),
    mainEntityOfPage: absoluteUrl(guide.path),
    image: absoluteUrl(SITE.image),
    datePublished: guide.published,
    dateModified: guide.updated,
    inLanguage: 'en',
    author: { '@id': ID.creator },
    publisher: { '@id': ID.creator },
    isPartOf: { '@id': ID.website },
  },
  {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE.name, item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: guide.heading, item: absoluteUrl(guide.path) },
    ],
  },
];

export interface RenderedPage {
  file: string;
  template: 'index.html' | 'page.html';
  head: string;
  body: string;
  /** Read by src/main.tsx to decide whether to hydrate. */
  prerendered?: 'landing';
}

const noop = () => {};

export const renderPages = (): RenderedPage[] => [
  {
    file: 'index.html',
    template: 'index.html',
    head: renderToStaticMarkup(<PageHead meta={HOME_META} graph={[website, webApplication, faqPage, creator]} />),
    body: renderToString(
      <RouteExperience initialRoute="landing" onSetSeoForRoute={noop} onTrackAnalyticsEvent={noop} />
    ),
    prerendered: 'landing',
  },
  {
    file: 'app.html',
    template: 'index.html',
    head: renderToStaticMarkup(<PageHead meta={PLANNER_META} graph={[website, webApplication, creator]} />),
    body: renderToStaticMarkup(
      <main className="content">
        <h1>{SITE.name}</h1>
        <p>{PLANNER_META.description}</p>
        <p role="status">Opening planner...</p>
        <noscript>The planner needs JavaScript to run.</noscript>
      </main>
    ),
  },
  ...GUIDES.map((guide): RenderedPage => ({
    file: `${guide.path.slice(1)}.html`,
    template: 'page.html',
    head: renderToStaticMarkup(<PageHead meta={guide} type="article" graph={[website, ...guideSchema(guide), creator]} />),
    body: renderToStaticMarkup(<GuidePage guide={guide} />),
  })),
  {
    file: '404.html',
    template: 'page.html',
    head: renderToStaticMarkup(
      <>
        <title>{`Page not found | ${SITE.name}`}</title>
        <meta name="robots" content="noindex" />
      </>
    ),
    body: renderToStaticMarkup(
      <main className="content">
        <h1>Page not found</h1>
        <p>
          Nothing is at this address. Go to the <a href="/">home page</a> or <a href="/app">open the planner</a>.
        </p>
      </main>
    ),
  },
];

const blockToMarkdown = (block: Block): string => {
  if (block.type === 'heading') return `### ${block.text}`;
  if (block.type === 'paragraph') return absoluteLinks(block.text);
  if (block.type === 'list') {
    return block.items
      .map((item, index) => `${block.ordered ? `${index + 1}.` : '-'} ${absoluteLinks(item)}`)
      .join('\n');
  }
  const row = (cells: readonly string[]) => `| ${cells.join(' | ')} |`;
  return [`${block.caption}:`, '', row(block.head), row(block.head.map(() => '---')), ...block.rows.map(row)].join('\n');
};

const buildLlmsTxt = (): string => `# ${SITE.name}

> ${SITE.summary}

${LANDING_FACTS.map((fact) => `- ${fact.term}: ${absoluteLinks(fact.detail)}`).join('\n')}

## Pages

- [Planner](${absoluteUrl('/app')}): the tool itself. Needs JavaScript.
- [Home](${absoluteUrl('/')}): what it does, and common questions.
- [Full text of every page](${absoluteUrl('/llms-full.txt')}): as one Markdown file.

## Guides

${GUIDES.map((guide) => `- [${guide.heading}](${absoluteUrl(guide.path)}): ${guide.description}`).join('\n')}
`;

const buildLlmsFullTxt = (): string => `# ${SITE.name}

> ${SITE.summary}

Source: ${absoluteUrl('/')}

${LANDING_FACTS.map((fact) => `- ${fact.term}: ${absoluteLinks(fact.detail)}`).join('\n')}

## How to plan a bedroom

${LANDING_STEPS.map((step, index) => `${index + 1}. ${step}`).join('\n')}

## Questions

${LANDING_FAQ_ITEMS.map((item) => `### ${item.question}\n\n${absoluteLinks(item.answer)}`).join('\n\n')}

${GUIDES.map((guide) =>
  [
    `## ${guide.heading}`,
    `Source: ${absoluteUrl(guide.path)} (updated ${guide.updated})`,
    guide.intro,
    ...guide.blocks.map(blockToMarkdown),
  ].join('\n\n')
).join('\n\n')}
`;

const buildSitemap = (): string => {
  const urls = [
    { path: HOME_META.path },
    { path: PLANNER_META.path },
    ...GUIDES.map((guide) => ({ path: guide.path, updated: guide.updated })),
  ].map((page) => {
    const lastmod = 'updated' in page ? `<lastmod>${page.updated}</lastmod>` : '';
    return `  <url><loc>${absoluteUrl(page.path)}</loc>${lastmod}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
};

/** Some hosts serve .txt without a charset, so keep these files to plain ASCII quotes. */
const straightQuotes = (text: string): string => text.replace(/[‘’]/g, "'").replace(/[“”]/g, '"');

export const renderTextFiles = (): Record<string, string> => ({
  'robots.txt': `# Search engines and AI crawlers are all welcome.
User-agent: *
Allow: /

Sitemap: ${absoluteUrl('/sitemap.xml')}
`,
  'sitemap.xml': buildSitemap(),
  'llms.txt': straightQuotes(buildLlmsTxt()),
  'llms-full.txt': straightQuotes(buildLlmsFullTxt()),
});
