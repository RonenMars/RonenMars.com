# ronenmars.com

Personal site and blog of Ronen Mars, served by Vercel at https://www.ronenmars.com.

Astro builds static HTML with no hydrated islands. The design is Mars Agentic Workshop (MAW), with tokens in `src/styles/tokens.css`, migrating from the MARS/OS retro desktop: Astro components under `src/components/` styled with plain CSS (`src/styles/`), with homepage content from `src/data/cv.js` and project case studies from `src/data/projects.js`. The Start and More menus, the theme toggle and the article Copy buttons are one small bundled script each. Articles are Markdown or MDX in a content collection.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (Node 22.23.4 or later, per Astro 7) |
| `npm run dev` | Dev server at http://localhost:4321, drafts included |
| `npm run build` | Production build into `dist/`, drafts excluded |
| `npm run preview` | Serve `dist/` locally |
| `npm run check` | Type-check `.astro`, `.ts` and JSDoc-typed `.jsx` (`astro check`) |
| `npm run lint` | Lint JS, JSX and TS with oxlint (it does not read `.astro` files) |
| `npm test` | Unit tests with Vitest (`src/**/*.test.ts`) |
| `npm run check:tokens` | Compare `tokens.css` with the Figma variables and check every colour pairing |
| `npm run check:dist` | After a build: no draft in `dist/`, one `h1`, canonical, title and description per page, `alt` and dimensions on every image, first-load JS under 10 KB gzip, every inline script and style listed by hash in the CSP in `vercel.json` |
| `npm run new-post -- <slug> "Title"` | Create `src/content/blog/<slug>/index.md` as a draft with valid frontmatter |
| `npm run cv:pdf` | Rebuild `public/Ronen_Mars_CV_frontend-upgraded.pdf` from `src/data/cv.js` (needs Chrome; the tool lives in `tools/cv-pdf/`) |
| `npm run cv:dev` | Open the CV page in the browser with live reload at http://localhost:5173 (the same page `cv:pdf` prints) |

## Routes

| Route | Source |
|---|---|
| `/` | `src/pages/index.astro` |
| `/projects/` | `src/pages/projects/index.astro` |
| `/projects/<slug>/` | `src/pages/projects/[slug].astro`, from `src/data/projects.js` |
| `/blog/` | `src/pages/blog/index.astro` |
| `/blog/<slug>/` | `src/pages/blog/[slug].astro` and `src/layouts/BlogLayout.astro` |
| `/blog/series/<series>/` | `src/pages/blog/series/[series].astro`; only for a series with a part on this build |
| `/blog/rss.xml` | `src/pages/blog/rss.xml.js` |
| `/sitemap.xml` | `src/pages/sitemap.xml.js` |
| `/terminal.json` | `src/pages/terminal.json.ts`, the terminal's data from `src/lib/terminal/site-data.ts` |
| `/robots.txt` | `public/robots.txt` |

URLs end in a slash. `vercel.json` sets `trailingSlash: true`, so `/blog` redirects to `/blog/`.

## Writing an article

```sh
npm run new-post -- my-article "My article title"
npm run dev   # open http://localhost:4321/blog/my-article/
```

Each article is a folder: `src/content/blog/<slug>/index.md` (or `index.mdx`). The folder name is the slug and the URL. Images live in the same folder and are referenced relatively (`./diagram.png`); Astro optimizes them and sets their dimensions.

Frontmatter (the schema is `src/content.config.ts`, and a build fails on an invalid field):

| Field | Required | Notes |
|---|---|---|
| `title` | yes | |
| `description` | yes | One or two sentences, used for search results, social previews and cards |
| `pubDate` | yes | `YYYY-MM-DD` |
| `updatedDate` | no | Shown as "Updated" when set |
| `draft` | no | Defaults to `true`; see Drafts |
| `tags` | no | List of strings |
| `series`, `seriesOrder` | no | Posts sharing a `series` get series navigation, ordered by `seriesOrder` |
| `heroImage`, `heroImageAlt` | no | A relative image path, and its alt text (required with an image); also used as the social preview image |
| `toc` | no | Table of contents from the `##` and `###` headings. Unset: shown when the article has three or more `##` sections. `true` or `false` forces it |
| `cta` | no | `{ text, label, href }`, a call to action at the end of the article |
| `author` | no | Defaults to `Ronen Mars` |
| `type` | no | `article` (default), `note`, `external` (a summary of an article published elsewhere) or `talk` |
| `externalUrl` | for `external`, `talk` | The original article or video |
| `videoId` | for `talk` | The 11-character YouTube id |
| `publisher` | no | Where the original was published |
| `canonicalUrl` | no | Only for a full copy of something published elsewhere. An `external` entry's canonical is its `externalUrl` |
| `featured` | no | Defaults to `false` |

## Writing code blocks and callouts

Code blocks are fenced Markdown, highlighted by Shiki; every block gets a language label and a Copy button.

| Want | Write |
|---|---|
| A filename in the block's bar | ` ```ts title="src/foo.ts" ` (single or double quotes; it replaces the language label) |
| Highlight a line | end the line with `// [!code highlight]` (use the language's own comment: `#`, `<!-- -->`) |
| Highlight lines by number | ` ```ts {1,3-4} ` (combines with `title`) |
| Show a diff | end a line with `// [!code ++]` (added) or `// [!code --]` (removed) |

Diff lines carry a `+` or `-` sign as well as a tint, and the notation comments are stripped from the output. Copy gives the code as it reads after the change: removed lines are left out, and no marker or sign is copied.

Callouts are GitHub-style alerts, one of `NOTE`, `TIP` or `WARNING`:

```md
> [!NOTE]
> The text of the callout, in Markdown.
```

A callout renders as an `<aside role="note">` with the kind as a visible label. A plain `>` quote stays a pull quote. The syntax is handled by `src/lib/callouts.ts` and `src/lib/code-blocks.ts`, and the styles are in `src/styles/prose.css`.

## Drafts

A post is a draft until its frontmatter says `draft: false`.

- `npm run dev` shows drafts, marked DRAFT.
- A production build (`VERCEL_ENV=production`) never includes drafts.
- A Vercel preview build includes drafts only when the Preview environment has `SHOW_DRAFTS=true`. A draft page carries `noindex, nofollow`.
- The sitemap and the RSS feed never list drafts, on any build. The sitemap also leaves out pages whose canonical URL is on another site.
- To check drafts in a local production-like build: `SHOW_DRAFTS=true npm run build && npm run preview`.

## Publishing an article

1. In the article's frontmatter, set `draft: false` and `pubDate` to the publication date.
2. Run `npm run check`, `npm run lint` and `npm run build`. Confirm `dist/blog/<slug>/index.html` exists and that the article appears in `dist/sitemap.xml` and `dist/blog/rss.xml`.
3. Commit on a branch and push it. Open the Vercel preview and read the article on a phone-width and a desktop window.
4. Merge into `main`. Vercel deploys production from `main`.
5. Open https://www.ronenmars.com/blog/<slug>/ and check the canonical URL, the social preview image and `https://www.ronenmars.com/blog/rss.xml`.

To correct a published article, edit it and set `updatedDate`.

## Analytics

Details, the event table and the UTM convention are in `docs/analytics.md`.

**Vercel Web Analytics and Speed Insights** (cookieless) are wired in `src/components/Analytics.astro` and off by default. They load only on a production build with `ENABLE_VERCEL_ANALYTICS=true`.

To turn them on:

1. Enable Web Analytics and Speed Insights for the project in the Vercel dashboard.
2. Add `ENABLE_VERCEL_ANALYTICS=true` to the Production environment variables.
3. Redeploy production.

To turn them off, remove the variable and redeploy. Vercel custom events need a Pro plan and are not wired up.

**Google Analytics 4** loads only on a production build with `PUBLIC_GA_ID` set (see `.env.example`), and only after the visitor clicks Accept in the consent banner. Decline, or no choice, means GA never loads. The footer's "Cookie settings" button re-opens the banner. Declining stops GA sending hits, but `_ga` cookies set earlier are not deleted. To turn GA off, remove `PUBLIC_GA_ID` and redeploy.

## Security headers

`vercel.json` sends a Content-Security-Policy (`default-src 'self'`) plus Referrer-Policy, X-Content-Type-Options, X-Frame-Options and Permissions-Policy on every route.
Every script and stylesheet is a file served from the site itself.
The exceptions are the theme script in `SiteLayout.astro` and the `<noscript>` style, which the policy allows by sha256 hash, and style attributes (`style-src-attr 'unsafe-inline'`, for syntax-highlighted code).
Third parties are limited to Google Analytics (script, image and connect origins, loaded only after consent) and `www.youtube-nocookie.com` for talk embeds.

Changing the theme script or the `<noscript>` style changes its hash.
`npm run check:dist` fails and prints the new hash: copy it into the `Content-Security-Policy` value in `vercel.json`.
A new third-party origin also needs adding there.
The header is applied by Vercel, so check a change on a preview deployment: the browser console reports any `Content Security Policy` violation.
