# Next Up website

Bilingual (Arabic default / English) brochure site for Next Up — Sudanese media
and content-production team, founded 2025.

- **Stack:** Astro (static), plain CSS with logical properties (RTL), no backend.
- **Routing:** `/ar/...` and `/en/...`, `/` redirects to `/ar/`.
- **Content:** all copy in `src/i18n/*.json`, all prices in `src/data/pricing.json`.
  Never hard-code text or numbers in components.
- **Design tokens:** `src/styles/global.css` (`--navy-*`, `--blue`, `--teal`, `--lime*`).
- **Fonts:** self-hosted via Fontsource (Tajawal, Montserrat, Bebas Neue).

## Setup

```bash
npm install
cp .env.example .env   # fill in PUBLIC_FORM_ENDPOINT when the team provides it
npm run dev
```

## Adding photos

- About: put the file in `src/assets/about/`, then set `aboutPhoto` in `src/data/site.ts`.
- Gallery: put files in `src/assets/gallery/`, then list them in `src/data/gallery.json`:
  `[{ "src": "src/assets/gallery/one.jpg", "alt": { "ar": "…", "en": "…" } }]`

## Adding a project

Put the thumbnail in `src/assets/works/`, then add an entry at the end of `src/data/works.json`.
The fields are described in `src/lib/works.ts`:

```json
[
  {
    "id": "coffee-launch",
    "category": "video",
    "client": { "ar": "…", "en": "…", "public": true },
    "title": { "ar": "…", "en": "…" },
    "summary": { "ar": "…", "en": "…" },
    "thumbnail": "src/assets/works/coffee-launch.jpg",
    "youtubeId": "VIDEO_ID",
    "vertical": false,
    "uploadDate": "2027-01-31"
  }
]
```

`"public": false` hides the client name on the site. It stays readable in this file, so leave
the name out entirely if the repository is public.

## Git workflow — one branch per batch

Each batch is a branch + PR against `main`. Keep commits small and conventional:

| Branch | Content |
|---|---|
| `chore/project-scaffold` | Project setup, config, robots, favicon |
| `feat/design-system` | Tokens, global CSS, Base layout, fonts |
| `feat/content-data-i18n` | site.ts, pricing.json, services.json, i18n JSON + helpers |
| `feat/layout-header-footer` | Header, nav, language toggle, footer |
| `feat/home-page` | Home sections |
| `feat/services-pricing-page` | Services & pricing UI |
| `feat/work-page-empty-state` | Work page with empty state |
| `feat/about-page` | About copy (draft until team approves) |
| `feat/contact-form` | Form + WhatsApp (behind env flag) |
| `feat/privacy-placeholder` | noindex privacy placeholders — unblocks the form |
| `feat/seo-structured-data` | SEO component, hreflang, JSON-LD |
| `feat/og-images-social` | OG images, social meta |
| `chore/a11y-performance` | Accessibility + Lighthouse pass, 404 |
| `chore/deploy-config` | Hosting config, noindex flag wiring |

## Deploying (Cloudflare Pages)

1. In the Cloudflare dashboard, create a **Pages** project and connect this GitHub repository.
2. Framework preset **Astro**, build command `npm run build`, output directory `dist`,
   production branch `main`. The Node version comes from `.nvmrc`.
3. For a preview, add no environment variables: search engines are blocked and the
   contact form is hidden.
4. Set `site` in `astro.config.mjs` to the address Cloudflare gives you, then push.
   Sharing images and `robots.txt` are built from it.
5. At launch (see the checklist), add `PUBLIC_FORM_ENDPOINT` and `PUBLIC_ALLOW_INDEXING=true`
   in the project's environment variables, then redeploy. The local `.env` is not used online.

## Before launch checklist


- [ ] Real domain in `astro.config.mjs` (`site`)
- [ ] Replace the temporary `public/og-*.jpg` and icons once the real logo arrives
- [ ] `PUBLIC_ALLOW_INDEXING=true`
- [ ] Privacy Policy draft (`privacy.sections` in `src/i18n/*.json`, visible with `npm run dev`)
      approved and legally reviewed, then `privacyApproved: true` in `src/data/site.ts`
- [ ] Form endpoint set in the hosting environment variables (the form stays hidden until the step above)
- [ ] Team approves Arabic (MSA rewrite) + English copy and all prices
- [ ] Logo SVGs in `src/assets/logo/` (all 9 versions + pattern)
- [ ] Original photos for gallery/About
