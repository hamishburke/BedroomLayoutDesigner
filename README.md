# Bedroom Layout Designer

Bedroom Layout Designer is a browser-based room planning app for creating and iterating on bedroom layouts.

## Current capabilities

- Multi-room workspace management.
- Room dimensions in `mm`, `cm`, `m`, `in`, or `ft` (state is stored in centimeters).
- Furniture and opening placement (doors/windows), rotation, and resize controls.
- Measurement line creation/editing with optional PDF inclusion.
- Undo/redo across workspace mutations.
- Local autosave with explicit workspace export/import (`.json`).
- PDF export for one room or all rooms.
- Offline support via service worker.

## Development commands

```bash
npm install
npm run dev
npm run lint
npm run test
npm run build
```

## User story workflow

- Workflow docs: `docs/user-story-workflow/README.md`
- Persona catalog: `docs/user-story-workflow/personas.json`
- Story backlog: `docs/user-story-workflow/backlog.json`
- Prioritize stories for agent assignment:

```bash
npm run stories:prioritize
```

## Pages and search

- `npm run build` writes every page as complete HTML, so crawlers that do not run JavaScript can read it. The last step, `scripts/prerender.mjs`, renders `src/prerender.tsx` into `dist/`.
- Edit copy in `src/content/`. Page HTML, JSON-LD, `sitemap.xml`, `llms.txt` and `llms-full.txt` are all generated from it.
- To add a guide, add an entry to `src/content/guides.ts`. Change `updated` when you change a guide.
- Guides exist only in the built site. Run `npm run build && npm run preview` to see them.
- `public/og.png` is the share image (1200 x 630).
