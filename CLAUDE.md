# patrickgraham.net — CLAUDE.md

Project context for Claude Code sessions. Keep this updated as the project evolves.

## Project Overview

**Site:** Developing Legacy — Patrick Graham's genealogy blog
**URL:** https://patrickgraham.net
**Tagline:** Unraveling Family History Through Technology and Expertise

This repo now deploys the Astro site only. The old Hugo site was removed from the working tree after migration and remains available in Git history.

## Repo Structure

```text
patrickgraham.net/
├── astro/          # active Astro site and Netlify build base
├── cypress/        # browser smoke tests
├── CLAUDE.md       # this file
├── netlify.toml    # Netlify config
└── package.json    # root helper scripts
```

## Astro Site (`astro/`)

### Tech Stack
- **Framework:** Astro 5.x (static output)
- **Styling:** Plain CSS in `src/styles/global.css`
- **Content:** Astro Content Collections (Markdown)
- **Deploy:** Netlify (`base = "astro"`, `publish = "dist"`)

### Key Commands
```bash
cd astro
npm install
npm run dev
npm run build
npm run preview
```

The root `npm run dev` command proxies to `npm --prefix astro run dev`.

### Content Collections (`astro/src/content/`)

| Collection | Path | Description |
|---|---|---|
| `posts` | `src/content/posts/` | Main blog posts by Patrick |
| `family-writings` | `src/content/family-writings/` | Writings authored by family members |
| `transcriptions` | `src/content/transcriptions/` | Transcribed historical documents |

Frontmatter schema is defined in `src/content/config.ts`:

```yaml
title: string
date: date
tags: string[]
image: string
caption: string
author: string
draft: boolean
```

### Pages
- `/` — home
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

## Content Overview

| Title | Collection | Date | Tags |
|---|---|---|---|
| First Post | posts | 2023-05-01 | — |
| St. Patrick's Day | posts | 2023-03-17 | Cox, Walsh, Irish |
| John Henry Johnson Trial | posts | 2023-05-01 | John Henry Johnson, Unique Uncles |
| Victory Gardens, Potato Bugs & Tootsie Rolls | family-writings | 2023-04-03 | Previc, Luketich |
| On Trial at Greenville | transcriptions | 1905-02-14 | John Henry Johnson |

## Notes

- Tag URLs are lowercased and space-to-hyphen slugified.
- The `transcriptions` collection is linked from posts but is not in the main nav.
- Add RSS (`@astrojs/rss`) and sitemap (`@astrojs/sitemap`) later if needed.
