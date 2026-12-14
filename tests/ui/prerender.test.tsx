import { describe, expect, test } from 'vitest';
import { GUIDES } from '../../src/content/guides';
import { LANDING_FAQ_ITEMS } from '../../src/content/landingContent';
import { SITE, absoluteUrl } from '../../src/content/site';
import { renderPages, renderTextFiles } from '../../src/prerender';

const pages = renderPages();
const documents = pages.map((page) => ({
  file: page.file,
  doc: new DOMParser().parseFromString(
    `<html><head>${page.head}</head><body><div id="root">${page.body}</div></body></html>`,
    'text/html'
  ),
}));
const indexed = documents.filter(({ file }) => file !== '404.html');
const urlFor = (file: string) => absoluteUrl(file === 'index.html' ? '/' : `/${file.replace('.html', '')}`);

describe('prerendered pages', () => {
  test('each page has one h1, its own title and description, and its own canonical URL', () => {
    for (const { file, doc } of indexed) {
      expect(doc.querySelectorAll('h1'), file).toHaveLength(1);
      expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(urlFor(file));
    }
    const titles = indexed.map(({ doc }) => doc.title);
    const descriptions = indexed.map(({ doc }) => doc.querySelector('meta[name="description"]')?.getAttribute('content'));
    expect(new Set(titles).size).toBe(indexed.length);
    expect(new Set(descriptions).size).toBe(indexed.length);
  });

  test('JSON-LD parses, and every @id it refers to is defined on the same page', () => {
    for (const { file, doc } of indexed) {
      const graph = JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!)['@graph'];
      const defined = graph.map((node: { '@id'?: string }) => node['@id']);
      const references = [...JSON.stringify(graph).matchAll(/\{"@id":"([^"]+)"\}/g)].map((match) => match[1]);
      for (const id of references) expect(defined, `${file} ${id}`).toContain(id);
    }
  });

  test('every question in the structured data is visible on the home page', () => {
    const home = documents.find(({ file }) => file === 'index.html')!.doc.body.textContent;
    for (const item of LANDING_FAQ_ITEMS) expect(home).toContain(item.question);
  });

  test('internal links go to pages that exist', () => {
    const known = new Set(indexed.map(({ file }) => new URL(urlFor(file)).pathname));
    for (const { file, doc } of documents) {
      for (const link of doc.querySelectorAll('a[href^="/"]')) {
        expect(known, `${file} links to ${link.getAttribute('href')}`).toContain(link.getAttribute('href'));
      }
    }
  });

  test('the 404 page is not indexed', () => {
    const doc = documents.find(({ file }) => file === '404.html')!.doc;
    expect(doc.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex');
  });
});

test('the sitemap and llms.txt list every guide', () => {
  const files = renderTextFiles();
  for (const guide of GUIDES) {
    expect(files['sitemap.xml']).toContain(`<loc>${absoluteUrl(guide.path)}</loc>`);
    expect(files['llms.txt']).toContain(absoluteUrl(guide.path));
    expect(files['llms-full.txt']).toContain(guide.intro.replace(/’/g, "'"));
  }
  expect(files['robots.txt']).toContain(`Sitemap: ${SITE.origin}/sitemap.xml`);
});
