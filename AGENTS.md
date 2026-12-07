# AGENTS.md

Astro site for www.ronenmars.com in the MARS/OS design (retro desktop): a homepage, project case studies and a Markdown blog. Commands, routes, frontmatter fields and the draft rules are in `README.md`; read it before changing content or build behaviour.

## Guardrails

- Work on a branch and leave `main` to the owner: a merge into `main` deploys production.
- Every article is created with `draft: true` and stays a draft until the owner says to publish it. Publishing is the README's "Publishing an article" steps, run only on that instruction.
- Article text is the owner's. Edit wording only when asked; fix markup, links and frontmatter freely.
- Analytics stays as wired: off unless `ENABLE_VERCEL_ANALYTICS=true` on production. Add no other tracking, cookies or third-party scripts.

## Conventions

- **Design.** MARS/OS: colour and spacing come from the tokens in `src/styles/global.css`, which are redefined for the Terminal theme (`html[data-theme="terminal"]`). Use tokens, never raw colours, so both themes keep their contrast. Square corners, hard shadows, bevels; Monocraft for display (self-hosted in `public/fonts/`), Atkinson Hyperlegible for body, JetBrains Mono for meta.
- **Mobile first.** Check 320, 390, 768 and 1440 px in both themes after a layout change: no horizontal scroll, touch targets at least 44 px.
- **Hydration.** Pages ship static HTML with no islands and no UI framework installed. A new interactive piece is a small `<script>`; adding a framework integration needs a reason, and its islands then prefer `client:visible` or `client:media` over `client:load`.
- **Content.** Only real projects, roles and links. Illustrative previews are labelled as such. No invented metrics, versions or stats.
- **Slugs** are lowercase words joined by hyphens, and the folder name is the URL. Renaming a published article's folder breaks its URL.
- **Images** sit beside the article's `index.md`, are referenced relatively and carry alt text.
- **Links** to sections of the homepage from a blog page use `/#id`, not `#id`.
- `cv.js` feeds the homepage and the downloadable CV. Keep project claims factual and current; the owner decides wording.

## Done means

`npm run check` reports 0 errors, `npm run lint` is clean, and `npm run build` succeeds. A change that touches drafts also checks that `dist/sitemap.xml` and `dist/blog/rss.xml` list no draft.
