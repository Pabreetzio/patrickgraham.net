# patrickgraham.net — CLAUDE.md

Project context for Claude Code sessions. Keep this updated as the project evolves.

## Project Overview

**Site:** Developing Legacy — Patrick Graham's genealogy blog
**URL:** https://patrickgraham.net
**Tagline:** Unraveling Family History Through Technology and Expertise

This repo holds both a legacy Hugo site and the active Astro site side by side during migration.

## Repo Structure

```
patrickgraham.net/
├── astro/          ← ACTIVE — Astro site (deploy target)
├── hugo/           ← LEGACY — original Hugo site (kept for reference)
├── CLAUDE.md       ← this file
├── netlify.toml    ← Netlify config (builds from astro/)
└── .gitmodules     ← Hugo theme submodules (hugo/themes/ramium, hugo/themes/hugo-chronicles)
```

## Astro Site (`astro/`)

### Tech Stack
- **Framework:** Astro 5.x (static output)
- **Styling:** Plain CSS in `src/styles/global.css` — no CSS framework
- **Content:** Astro Content Collections (markdown)
- **Deploy:** Netlify (`base = "astro"`, `publish = "dist"`)

### Key Commands
```bash
cd astro
npm install       # install deps
npm run dev       # dev server at localhost:4310
npm run build     # production build to astro/dist/
npm run preview   # preview the build
```

### Content Collections (`astro/src/content/`)

| Collection | Path | Description |
|---|---|---|
| `posts` | `src/content/posts/` | Main blog posts by Patrick |
| `family-writings` | `src/content/family-writings/` | Writings authored by family members |
| `transcriptions` | `src/content/transcriptions/` | Transcribed historical documents |

**Frontmatter schema** (defined in `src/content/config.ts`):
```yaml
title: string           # required
date: date              # required
tags: string[]          # default []
image: string           # optional — path like /image/foo.jpg
caption: string         # optional — image caption
author: string          # optional — for guest/family authors
draft: boolean          # default false
```

### Pages
- `/` — home (recent posts + family writings preview)
- `/posts/` — all posts index
- `/posts/[slug]/` — individual post
- `/family-writings/` — family writings index
- `/family-writings/[slug]/` — individual family writing
- `/transcriptions/` — transcriptions index
- `/transcriptions/[slug]/` — individual transcription
- `/tags/` — all tags
- `/tags/[tag]/` — posts filtered by tag

### Images
Images live in `astro/public/image/` and are referenced in frontmatter as `/image/filename.ext`.

Current images:
- `Anton_Luketich.png`
- `Margaret_Cox.jpg`
- `on-trial-at-greenville.png`
- `potato-beetle.jpg`

### Layouts
- `BaseLayout.astro` — full page shell (head, nav, footer)
- `PostLayout.astro` — wraps BaseLayout, adds post header (title, date, tags, image)

### Design
- Serif typography (Georgia), warm earth tones (`--color-accent: #7b4f2e`)
- Max content width: 720px
- No JavaScript framework — pure Astro static output

## Hugo Site (`hugo/`)

Original Hugo site — **do not actively develop**, keep for reference during migration.

- Theme: `ramium` (git submodule at `hugo/themes/ramium`)
- Config: `hugo/config.toml`
- Content mirrors what's now in `astro/src/content/`

## Content Overview

| Title | Collection | Date | Tags |
|---|---|---|---|
| First Post | posts | 2023-05-01 | — |
| St. Patrick's Day | posts | 2023-03-17 | Cox, Walsh, Irish |
| John Henry Johnson Trial | posts | 2023-05-01 | John Henry Johnson, Unique Uncles |
| Victory Gardens, Potato Bugs & Tootsie Rolls | family-writings | 2023-04-03 | Previc, Luketich |
| On Trial at Greenville | transcriptions | 1905-02-14 | John Henry Johnson |

## Migration Status

- [x] Hugo → `/hugo/` subfolder
- [x] Astro scaffolded in `/astro/`
- [x] All content ported to Astro content collections
- [x] Images copied to `astro/public/image/`
- [x] All pages & layouts created
- [x] Netlify config updated to build Astro
- [ ] Custom domain / DNS (verify after deploy)
- [ ] Remove Hugo submodule once Astro is live and stable
- [ ] Add RSS feed (`@astrojs/rss`)
- [ ] Add sitemap (`@astrojs/sitemap`)

## Notes

- Tag URLs are lowercased and space-to-hyphen slugified (e.g., "John Henry Johnson" → `/tags/john-henry-johnson/`)
- The `transcriptions` collection isn't in the main nav — linked from posts that reference them
- `astro/src/content/config.ts` defines Zod schemas for all collections
