# Analytics

## Stack

- Vercel Web Analytics and Speed Insights are cookieless and not gated by consent.
  Both load only on a production build with `ENABLE_VERCEL_ANALYTICS=true` (`src/components/Analytics.astro`).
- GA4 (`PUBLIC_GA_ID`, see `.env.example`) loads on production builds only, and only after the visitor clicks Accept in the consent banner (`src/components/Consent.astro`).
- No Google Tag Manager.

## Consent

- The banner shows until the visitor chooses Accept or Decline.
  Without JavaScript it stays hidden and GA never loads.
- The choice is stored in `localStorage` under `analytics-consent` (`granted` or `denied`).
- With `denied` or no choice, `gtag.js` is never requested and `track()` does nothing.
- "Cookie settings" in the footer re-opens the banner, so withdrawing is as easy as accepting.
- Decline sets `window['ga-disable-<ID>'] = true`, which stops an already-loaded `gtag.js` sending hits on the current page, and stores `denied` so GA is not loaded on the next page.
- `_ga` cookies set before a decline are not deleted.
- The GA ID is inlined into the JS bundle at build time, never into the HTML.
  `astro.config.mjs` sets `assetsInlineLimit: 0` so Astro keeps every `<script>` as a file.

## Events

`track()` in `src/lib/analytics.ts` is typed and does nothing outside production, without `PUBLIC_GA_ID`, or without consent.
One delegated click listener in `Consent.astro` fires the events below from the link's `href`.

| Event | Params | Fired when |
| --- | --- | --- |
| `contact_click` | `location` | A `mailto:` link is clicked |
| `project_click` | `project` (slug) | A link to `/projects/<slug>/` is clicked |
| `resume_download` | `file` (path) | A link to a `.pdf` is clicked |
| `social_click` | `network` (`github`, `linkedin`, `medium`), `location` | A link to `github.com/RonenMars`, LinkedIn or Medium is clicked |

`location` is `footer` inside the footer, otherwise the page path.

## UTM convention

Use lowercase, hyphenated values on every link shared outside the site.

| Param | Rule | Examples |
| --- | --- | --- |
| `utm_source` | Where the link is posted | `linkedin`, `github`, `medium`, `email-signature`, `cv-pdf` |
| `utm_medium` | Channel type | `social`, `email`, `referral`, `document` |
| `utm_campaign` | Short purpose, optionally with a year-month | `job-search-2026-12`, `writing-launch` |
| `utm_content` | Optional, tells apart links within one post | `profile-header`, `post-1` |

Do not add UTM parameters to links inside the site, because they overwrite the original referrer.
