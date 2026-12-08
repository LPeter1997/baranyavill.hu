# baranyavill.hu

Portfolio site for Baranyavill (villamossági szolgáltatások). Built with [Astro](https://astro.build), plain CSS, no client-side JavaScript. Hosted on GitHub Pages.

## Local development

Requires Node.js 22.12+ (24 recommended).

```sh
npm install
npm run dev       # http://localhost:4321 with live reload
npm run build     # static output in dist/
npm run preview   # serve the built dist/
```

## Where things live

| What | Where |
|---|---|
| Phone, email, name, tagline | `src/data/site.ts` |
| Service pages (one per tile) | `src/content/services/*.md` |
| Other pages | `src/pages/` |
| Colors, fonts, spacing | `src/styles/global.css` (top: design tokens) |
| Icons | `src/components/Icon.astro` |

To add a service, add a Markdown file to `src/content/services/` with `title`, `short`, `icon`, `order` (and optional `badge`).

## Workflow

- Never commit to `main` directly. Work on a branch, open a PR, preview locally, then merge.
- Merging to `main` deploys automatically via `.github/workflows/deploy.yml`.
- DNS is managed at admin.elin.hu (keep the email records).
