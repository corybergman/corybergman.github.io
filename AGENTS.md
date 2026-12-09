# Cory's Blog — how to work on this site

This is a personal blog built with **Astro** (the official `blog` template).
There is no CMS and no database. Posts are Markdown files; publishing is a git push.

## Adding a new post

Create a file in `src/content/blog/<slug>.md`. The filename becomes the URL
(`/blog/<slug>/`). Use this frontmatter:

```markdown
---
title: 'Post title'
description: 'One-line summary — this is the excerpt shown in the homepage feed.'
pubDate: 'Jul 19 2026'          # required. Format: MMM DD YYYY
updatedDate: 'Jul 20 2026'      # optional
subtitle: 'A subhed'            # optional — shown under the H1 on the post page only
cover: '../../assets/posts/my-image.webp'   # optional — cover image, path relative to the post file
coverAlt: 'Describe the image'  # optional — alt text for the cover
tags: ['media', 'mobile']       # optional — rendered as chips at the end of the post
---

Body in Markdown.
```

- `subtitle` is rendered by `src/layouts/BlogPost.astro` (`.subtitle`, under the H1). It is not used in feeds, OG cards or meta tags — those use `description`.
- Dev gotcha: after adding a field to the schema in `src/content.config.ts`, the dev server can keep serving posts without it even after a restart. Stop it, delete `.astro/data-store.json` and `node_modules/.vite`, and start again. Production builds are unaffected.
- `cover` images live in `src/assets/posts/` and are optimized by Astro. The cover shows under the headline/subhed on the post page (`.cover` in `BlogPost.astro`) and across the top of the home page's Latest post card (`.featured-cover` in `index.astro`). It does not change the social preview card — set `image` for that.
- `pubDate` controls sort order (newest first). It is required.
- `description` is reused as the feed excerpt, so write it as a real teaser.
- `tags` render as chips under the post and become RSS categories.
- For components/interactivity inside a post, use `.mdx` instead of `.md`.

## Design

The site follows a design handoff: a topographic trail-map masthead, IBM Plex
Sans/Mono type, and pine-green accents. Three views — homepage feed, single
post, About. Source of truth for the look is `~/Documents/design_handoff_corybe_site/`.

All colors, spacing, and type live as CSS variables in `src/styles/global.css`
(`--pine`, `--ink`, `--contour`, `--frame-max`, etc.). Change the design there
first; components reference the variables.

**The site is dark-only** since 2026-09-08 (Cory: "it looks a lot better"): `BaseLayout` sets `data-theme="dark"` on `<html>`, so the `[data-theme='dark']` palette always wins, `BaseHead` ships a single dark `theme-color`, and the manifest's `background_color` is the dark page color. To go back to following the system setting, remove that one attribute and restore the paired `theme-color` metas. Under the hood dark mode still works the original way — keep the palettes complete:
The complete light palette is declared on bare `:root`; the dark palette
redefines those same names twice, in `@media (prefers-color-scheme: dark)`
(guarded as `:root:not([data-theme='light'])`) and in `:root[data-theme='dark']`.
That second block is deliberate: dropping in a toggle later means writing
`data-theme` onto `<html>` and nothing else.

Rules when adding styles:
- **Never hardcode a color in a component.** Use a token, or add one to all
  three blocks in `global.css`. A color defined only inside a media query
  breaks the other theme.
- Photos (masthead, avatar) carry `filter: var(--photo-filter)`, which dims
  them slightly in dark mode so they don't glare. Apply it to any new photo.
- `BaseHead.astro` ships a matching pair of `theme-color` meta tags.

## Site-wide settings

- Site title / bio / social links: `src/consts.ts`
- Global tokens (colors, fonts, spacing): `src/styles/global.css`. `--frame-pad` steps 104px → **48px at ≤950px** → 24px at ≤700px; the 48px step is load-bearing (without it the home hero portrait wraps under the text at ~925px). `--faint` (light) was darkened to `#6f6b64` on 2026-09-08 so 12.5px mono dates clear 4.5:1 — don't lighten it back.
- Fonts (IBM Plex via Astro's Google provider): `astro.config.mjs` + `src/components/BaseHead.astro`
- Masthead photo (tall/short + per-page override): `src/components/TopoMasthead.astro`. `variant="tall"` → `masthead1.png` (homepage), `variant="short"` → `masthead2.png` (everywhere else). A page can override both by passing `masthead={…}` to `BaseLayout`, which forwards it as TopoMasthead's `image` prop — **About does this** with `src/assets/masthead-about.jpg` (the Seattle skyline) and **Projects does too** with `src/assets/masthead-projects.jpg` (the Pike Place Market sign at dusk; band `top:535, height:444` at full width of Cory's 2000×1500 `src/assets/pikeplace.png`, resized to 1800×400, mozjpeg q88 — this is the second photo, he rejected the first daytime one), and **Speaking** with `src/assets/masthead-speaking.jpg` (Seattle waterfront with a state ferry and the skyline; band `top:0, height:444` of Cory's 2000×465 `src/assets/waterfront.jpg`, resized to 1800×400, mozjpeg q88 — replaced an Amazon HQ/Spheres shot he rejected the same day. Cory's rule for this one: the Smith Tower spire at the top and the ferry hull at the bottom must both stay in frame, so only trim water). Supply overrides at **1800×400** (2× the 900×200 display size) or they look soft on retina; the 4.5:1 ratio matches the other two.
  - `masthead-about.jpg` was cut from the 4032×3024 original at `~/Documents/downtownseattle.HEIC` (band `top:268, height:896` at full width, resized to 1800×400, mozjpeg q88 → ~130KB). sharp can't decode that HEIC (iref security limit), so convert first: `sips -s format png in.HEIC --out out.png`. The original is **not** in the repo, so keep that HEIC if you want to re-crop later.
- Header + nav (active state): `src/components/SiteHeader.astro` — **one header for every page** since the 2026-09-08 home redesign: name (22px link) left, nav right, `flex-wrap`, hairline below, **no avatar** (removed everywhere on purpose — the headshot now appears in the home hero and on About). The current page is `--ink`, the rest `--muted`; there is no underline. The nav is **Home · Writing · Speaking · Projects · About** (RSS lives in the footer; Writing replaced Topics on 2026-09-09), driven by a single `links` array. To add a tab: add an entry there, widen the exported `NavKey` union, and pass the matching `active="…"` from the page. `NavKey` is re-used by `BaseLayout`, so a typo in `active` is a type error. At ≤700px the nav drops to 13px/13px-gap so the links fit one row under the name on a 375px phone. The home page's H1 is in its hero, not the header.
- Site footer (social links with brand icons + copyright/RSS): `src/components/SiteFooter.astro`, rendered for every page by `BaseLayout` after the slot. Order is RSS · LinkedIn · Twitter · Bluesky · Threads · Facebook · GitHub (Facebook added 2026-12-08 to the footer and the About chips, same position; it is not in JSON-LD `sameAs` or llms.txt) — **no Email**, which lives only on the About page under "Contact me". RSS leads the row and is not a social account; it moved out of the nav so the header carries only site sections. The `<link rel="alternate" type="application/rss+xml">` autodiscovery tag in `BaseHead` is unaffected — feed readers find the feed through that, not the visible link. The Twitter label is just "Twitter" here because the X logo sits next to it; the About page's chip still reads "X/Twitter", since it has no icon to carry the X. Icons are **inlined 24×24 path data** in the `ICON` map — no icon package, no extra request. Five came from `simple-icons` (installed with `--no-save`, paths extracted, package removed, so `package.json` is untouched); **`linkedin` is hand-drawn** because simple-icons dropped LinkedIn at the company's request. They fill with `currentColor` at 0.72 opacity so they work in both themes and brighten on hover. Links come from `SOCIAL` in `src/consts.ts` — the same source the About page's "Elsewhere" chips use, so edit a handle in one place. Pass `footerSocial={false}` to `BaseLayout` to hide the social row on a page that already lists them; **About does this**, otherwise the links appear twice a few pixels apart.
- Shared page shell (masthead + header + slot + footer): `src/layouts/BaseLayout.astro`
- Tag-archive post row (excerpt clamped to 3 lines, pulled from post body): `src/components/PostListItem.astro` — used **only by `/tags/<slug>/`** now; the home page has its own compact rows (below).
- Headshots: `src/assets/corybe_2026.jpg` is the 2026 studio portrait **already cropped by Cory to head and shoulders (1173×1012, no hands)** — he re-uploaded it via the GitHub web UI on 2026-09-09, replacing the full-length 1173×1600 original. The home hero shows it via `astro:assets` (`widths={[295, 590]}`) in a 250×225 rounded box with `object-fit: cover; object-position: 50% 8%`. **On phones (≤700px)** a hand-written `<picture>` swaps in `headshot-2026.jpg` as a 112px square beside the H1 (the hero becomes a grid, `.hero-text` goes `display: contents`) — Astro's `<Picture>` has no slot for art-direction sources, hence the manual markup via `getImage`. About uses `src/assets/headshot-2026.jpg`, an 800×800 face crop (sharp `extract({left:230, top:80, width:660, height:660})` — the coordinates still hold, since the new file is the old one with the bottom removed). The About "Download headshot" link serves `public/corybergman.jpg`, a straight mozjpeg re-encode of `corybe_2026.jpg` with metadata stripped — regenerate it with sharp whenever that asset changes. The OG-card avatar in `src/og/card.ts` reads `headshot-2026.jpg`. The old candid selfie `src/assets/avatar.jpg` is used **only by the 404 page** (the joke depends on that face); don't swap it there. `Avatar.astro` was deleted with the header avatar.
- Post layout (date, H1, body, tags, prev/all nav): `src/layouts/BlogPost.astro`
- **Home page, 2026-11-27 (overrides the older description below):** the Speaking card is **commented out** in `index.astro` (Cory has no upcoming events; uncomment the block and the `engagements` import to restore it). In its place is the **Latest post card** (`.featured`): the newest post in the enclosed card shell with a `--pine` left rule, "Latest post" eyebrow + date, large title, `description`, "Read the post →". The roll under it is headed **"More writing"** and shows the next `RECENT_COUNT - 1` posts, so publishing a post rotates the card automatically.
- **Positioning refresh, 2026-11-28:** hero label is now "AI · Global security · Journalism" (was "Verification · AI · Global security"); `SITE_DESCRIPTION` opens "combines AI and journalism"; the About opening, About meta description, `llms.txt` bio and Person JSON-LD all say "AI product leader and journalist" — keep those four in sync.
- **Home hero copy, 2026-11-28 (Cory's words, overrides the older description below):** H1 is "Hi, I'm Cory." and the lede is his three-sentence intro (builds AI products for global security teams; journalist; AI and human judgment). The H1 **no longer drives** the page `<title>` or the default OG card — those still read "Getting the facts right in an AI world" and were left as they were.
- **Home hero on phones, 2026-11-28 (overrides the grid description below):** at ≤700px the desktop portrait is hidden and a second `<img class="portrait-phone">` inside `.hero-text` (the 112px square face crop) is **floated right** under the keyword label, so the H1 and lede wrap around it. The old grid put the photo beside the H1 only, which left a hole next to the short "Hi, I'm Cory." headline.
- Home page: `src/pages/index.astro` — **redesigned 2026-09-08** from the Claude Design handoff at `~/Documents/design_handoff_corybe_home/` (README = spec; `Corybe Home.dc.html` = reference). Top to bottom: hero (mono keyword label "Verification · AI · Global security" above the H1 "Getting the facts right in an AI world.", lede about verifying what's true in an AI world "from newsrooms to Factal", title line "Co-founder and chief product officer at Factal.", "More about me →", portrait. Chosen by Cory 2026-11-11 as his positioning: verification is the thread tying journalism, Factal and AI together; "global security" not "risk intelligence" in the label; no years-of-experience line ("I feel old"). On phones the label spans row 1 and the H1 + 112px portrait share row 2. The H1 also drives the home `<title>` and the default OG card text in `src/pages/og/default.png.ts`), the **Speaking card** (the only enclosed block: "Upcoming speaking events" eyebrow, then every upcoming engagement as title + mono "venue · date" line, then "Learn more about speaking →" → `/speaking`). The events come from the shared `engagements` array in `src/lib/speaking.ts`, so adding an event there updates both the home card and the Speaking page; descriptions show only on `/speaking`. The one-line pitch ("I speak about practical AI…") was removed from the card 2026-11-14 (Cory's call). **"Where I focus" was removed 2026-10-08** (Cory's call); the card's second body paragraph ("Drawing on my work…") went at the same time to keep the card compact. Then **Recent writing**: the newest `RECENT_COUNT` (5) posts as date / title / one-line excerpt, then "Browse the full archive, back to 2011 →" → `/writing/`. **Excerpts are the post's `description` frontmatter**, so keep new descriptions to roughly 100–120 characters — they double as the meta description and RSS teaser. The `verification` tag (created 2026-09-09) covers posts about establishing what's true (AI verification, disinformation, fact-checking) — keep tagging posts on that theme with it. All hero/speaking copy was written by Cory — do not reword. · About: `src/pages/about.astro`
- **No archive toggle and no pagination on the home page** (since 2026-09-08). The old `<details>` "Earlier writing" toggle went with the redesign; the full list of posts lives on `/writing/` (grouped by year) and each `/tags/<slug>/` archive, and every post keeps its one permanent URL. If a chronological all-posts page is ever wanted again, add it as a new route rather than reviving the toggle.
- 404 page: `src/pages/404.astro` (full-size annoyed candid from `src/assets/avatar.jpg` — deliberately NOT the studio headshot the rest of the site uses; GitHub Pages serves the built `404.html` for unknown paths)
- Projects page (Companies + Writing + Press index): `src/pages/projects.astro` — fill the `writing` / `press` arrays at the top of the file (each: title, url, source?, date?, description?). Empty section shows "Coming soon."
- **Companies** are **not** in `projects.astro`. They live in `src/lib/companies.ts` (slug, title, url?, date?, description?, logo?) because each one also gets its own page. The `/projects` index shows logo, name, date, a two-line teaser and a "Read more" link, all pointing at the company page; the full description appears only on that page. The teaser is the description with its markup stripped (`companySummary(item, 280)`), visibly truncated by a CSS `line-clamp: 2` — links are dropped so they don't compete with "Read more". The 280-char server-side cap matters: the clamp only hides text, and before 2026-11-28 the full Breaking News description (ending "last update on Dec. 31, 2016") sat in the /projects HTML, so search engines dated the page Dec 31, 2016. Don't go back to the uncapped `companyPlainText()` there. Same treatment as the post excerpts on the home feed, two lines instead of three. Route: `src/pages/projects/[company].astro` → `/projects/<slug>/`. Always build links with the `companyUrl()` helper, and note `slug` is **explicit, not derived** — those URLs are permanent and auto-slugging "Breaking News (NBC News)" would be ugly. A company with no `url` (Breaking News) simply gets no "Visit" link. `llms.txt.ts` imports the same array, so the AI index lists the company pages automatically.
- **Speaking page clip, 2026-11-28:** one linked text line closes the pitch ("To see me in action, watch a clip from…"), driven by the `video` object at the top of `speaking.astro`. A thumbnail/click-to-play embed was tried and dropped by Cory — the YouTube still is a slide, not him.
- Speaking page (pitch + engagements): `src/pages/speaking.astro`. The photo under the H1 is `src/assets/cory_osac_2026_panel.webp` (Cory on a four-person panel at the 2026 OSAC Annual Briefing; his own toned-down edit and crop, 2000×1207, swapped in 2026-11-19 for the 2024 keynote shot `cory_osac_ai.jpeg`, which now appears lower on the page, above "Recent speaking events", cropped to 16:9 with `object-position: center 38%` via the `.event-img` class; it's the 2024 OSAC Annual Briefing, not a regional event). It displays at its **natural aspect ratio with no CSS crop** — Cory crops the photo himself, so don't add `aspect-ratio`/`object-fit` back. Upcoming engagements live in `src/lib/speaking.ts` (each: event, url?, venue?, date?, description?), shared with the home page's speaking card; keep them in date order with the recurring GSB last, and move past events into the page's `recentEvents` list.
- Post URLs: native posts live at `/blog/<slug>/` (`src/pages/blog/[...slug].astro`). Posts migrated from the old Tumblr blog carry a `tumblrId` in frontmatter and are served at their original `/post/<tumblrId>/<slug>/` path (`src/pages/post/[id]/[...slug].astro`) so search-indexed links don't break. Always build post links with the `postUrl(post)` helper in `src/consts.ts` — never hardcode `/blog/${post.id}/`.
- **Writing page** (`src/pages/writing.astro` → `/writing/`, since 2026-09-09): the archive. Intro line, topic chips as the filter row (most-used first, linking to `/tags/<slug>/`), then every post newest-first grouped by year in compact date/title rows. It replaced the old `/tags/` topic index, which is now a redirect in `astro.config.mjs` (`redirects: { '/tags': '/writing' }`). The per-topic archives **stay at `/tags/<slug>/`** (`src/pages/tags/[tag].astro`; don't rename them — they're linked from post chips and llms.txt and are indexed); their crumb reads "Writing / <tag>" and they use the `writing` nav key and OG card. Tag chips on posts link here via the `tagSlug()` helper in `src/consts.ts` — always slug tags with it so links and routes stay in sync.
- **Post page polish, 2026-11-29:** (1) post pages highlight **Writing** in the nav (`active="writing"`), not Home. (2) `strong` in a post body is `--ink`, a step brighter than body text, so bolded list lead-ins scan. (3) Two new optional frontmatter fields: `coverCredit` (small mono caption under the cover, e.g. `'Illustration created by ChatGPT'`) and `related` (array of post ids, i.e. filenames without `.md`), which `BlogPost.astro` resolves and renders as a "Related" block between the body and the tags; an unknown id fails the build. Use these instead of italic "Related:" or credit lines at the end of the body. (4) The bottom nav shows Previous (older) and Next (newer) with labels, stacked on phones, plus "All posts" → `/writing/`; both routes pass `prevPost` and `nextPost`.
- **Post lede (2026-11-29):** the opening paragraph of every post is set larger and brighter (19px, `--ink`) by a selector in `BlogPost.astro`. If the post opens with an image, the paragraph after it gets the style; italic-only notes and captions are skipped. No frontmatter needed. Chosen over a drop cap or small-caps first words because 19 of 48 posts open with an image and those break more easily.
- **Newsletter page (`src/pages/newsletter.astro` → `/newsletter`, since 2026-11-29):** H1, a one-paragraph pitch, the `Subscribe` card in its `bare` form (form only; `source="newsletter"`), an RSS line, then the five newest posts and an archive link. It is in the header nav between Projects and About (`NavKey` `newsletter`), has its own OG card (`newsletter` in `og-cards.ts`) and a line in `llms.txt.ts`. The intro copy is Claude's, adapted from the signup card's pitch; keep the two in step and never promise a fixed schedule. **Nav on phones:** six links don't fit one row at 375px, so the Home link is hidden at ≤700px (`.nav-home`; the site name already links home). Adding a seventh link means rethinking the phone nav.
- **Newsletter signup (Buttondown, username `corybe`, since 2026-11-28):** `src/components/Subscribe.astro`, a card with a plain HTML form (no script) posting to Buttondown's embed-subscribe endpoint in a new tab; Buttondown handles double opt-in. Username and URLs live in `NEWSLETTER` in `src/consts.ts`. Rendered at the end of every post by `BlogPost.astro` (between tags and the prev/all nav), at the bottom of About, and at the bottom of the home page under the archive link (full frame width, like the Latest post card); the `source` prop (`post` / `about` / `home`) is sent as `utm_source` so Buttondown shows where signups came from. It sits in the layout, not the post body, so it never appears in the RSS feed. The pitch copy was Claude's suggestion, picked as the default — it promises one email per post, "usually once or twice a month"; never promise a fixed schedule there.
- Feed excerpt helper (opening prose of a post body): `src/lib/excerpt.ts` — shared by the home feed and tag archives.
- RSS feed: `src/pages/rss.xml.js` — full-content feed. Renders each post's real HTML via Astro's container API and absolutizes root-relative links; `content` carries the full post, `description` stays the teaser.
- Frontmatter schema (title, description=excerpt, pubDate, tags): `src/content.config.ts`
- Google Analytics (gtag G-7S4QWH00Z4) + schema.org Person JSON-LD: `src/components/BaseHead.astro`
- OG / social preview images: auto-generated per post at build. Card design + renderer (satori → SVG → sharp → PNG) in `src/og/card.ts`; fonts in `src/og/fonts/` (IBM Plex woff). Per-post endpoint `src/pages/og/[slug].png.ts` emits `/og/<post-id>.png`; `src/pages/og/default.png.ts` is the fallback card, now used only by the homepage and 404. **Standing pages have their own cards**: titles live in `src/lib/og-cards.ts` (the four standing pages plus one per company, pulled from the same `companies` array), the endpoint is `src/pages/og/page/[slug].png.ts` → `/og/page/<slug>.png`, and each page passes `image={pageCard('<slug>')}` to `BaseLayout`. Tag archives reuse the `writing` card rather than generating one per tag. To add a card, add a slug/title to `og-cards.ts` and pass `pageCard()` from the page — the two must stay in sync, since an unknown slug 404s. A post can override with an `image` frontmatter field (path or URL). **Since 2026-11-29 a post with a `cover` uses that as its share image** (Cory's call): `BlogPost.astro` crops it to a 1200×630 JPEG with `getImage` and passes that instead of the card; order is `image` → `cover` → generated card. The `/og/<post-id>.png` card is still built for those posts but unused. `BaseHead` wires `og:image`/`twitter:image` (summary_large_image) and, on posts (`article` prop), `og:type=article` + a `BlogPosting` JSON-LD block. Post pages thread `image`/`article`/dates/tags via `BlogPost` → `BaseLayout` → `BaseHead`; routes pass `id={post.id}`.
- AI discoverability index: `/llms.txt`, **generated at build time** by `src/pages/llms.txt.ts` from the blog collection. It lists every post (title, URL, date, description), the tag vocabulary, and the standing pages. **Never hand-edit it and never re-add a static `public/llms.txt`** — publishing a post updates the index automatically on the next deploy. Only edit `src/pages/llms.txt.ts` when the *bio, standing pages or external links* change.
- Favicons / app icons: the mark is **"CB"** in IBM Plex Sans SemiBold — an off-white C (`#f0eee9`, dark `--ink`) and a sky-blue B (`#6fb2ef`, dark `--pine`) on the dark page colour (`#16171a`), 6px radius. Redrawn 2026-09-09 because the previous white-on-blue rounded square looked like LinkedIn's logo (Cory: "lol"); don't go back to white-on-blue. Letters are pre-outlined vector paths so no webfont is needed at render time. Every file in `public/` is **generated** by `scripts/generate-icons.mjs` (`node scripts/generate-icons.mjs`, sharp only, no new deps) — `favicon.svg`, `favicon.ico` (16/32/48), `apple-touch-icon.png` (180, full bleed), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`. **Don't hand-edit those files**; edit `MARK_PATH`/geometry in the script and re-run. `favicon.ico` **must stay at the site root** — DuckDuckGo, Bing, Slack and feed readers only look there and ignore an SVG-only favicon (this was why the icon was missing from search results). `<link>` tags live in `src/components/BaseHead.astro`; icon list + theme colour in `public/site.webmanifest`.
- Final domain (for RSS + canonical URLs): `site` in `astro.config.mjs`

## Development

Start the dev server in background mode:

```
astro dev --background
```

Manage it with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Other commands:

```
npm run build    # production build into ./dist (also type-checks content)
npm run preview  # preview the built site
```

## Publishing

Live at **https://corybe.com** via **GitHub Pages** (repo
`corybergman/corybergman.github.io`). Every push to `main` triggers
`.github/workflows/deploy.yml`, which builds on Node 22 and deploys. So:
edit → commit → `git push origin main` → live in ~1 minute. Custom domain is
set by `public/CNAME`; HTTPS is enforced.

## Astro documentation

Full docs: https://docs.astro.build — see the guides on
[content collections](https://docs.astro.build/en/guides/content-collections/),
[routing](https://docs.astro.build/en/guides/routing/),
[components](https://docs.astro.build/en/basics/astro-components/), and
[styling](https://docs.astro.build/en/guides/styling/).
