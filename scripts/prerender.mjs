// Last build step: writes each page from src/prerender.tsx into dist/.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const { renderPages, renderTextFiles } = await import(resolve(root, '.prerender/prerender.js'));

const templates = Object.fromEntries(
  ['index.html', 'page.html'].map((name) => [name, readFileSync(resolve(dist, name), 'utf8')])
);

const fill = (template, marker, value) => {
  if (!template.includes(marker)) throw new Error(`Template is missing ${marker}`);
  return template.replace(marker, () => value);
};

// page.html is only a template. Remove it first so it is never published.
rmSync(resolve(dist, 'page.html'));

for (const page of renderPages()) {
  let html = fill(templates[page.template], '<!--head-->', page.head);
  html = fill(html, '<!--app-->', page.body);
  if (page.prerendered) {
    html = fill(html, '<div id="root">', `<div id="root" data-prerendered="${page.prerendered}">`);
  }
  writeFileSync(resolve(dist, page.file), html);
  console.log(`[prerender] ${page.file}`);
}

for (const [file, text] of Object.entries(renderTextFiles())) {
  writeFileSync(resolve(dist, file), text);
  console.log(`[prerender] ${file}`);
}

rmSync(resolve(root, '.prerender'), { recursive: true });
