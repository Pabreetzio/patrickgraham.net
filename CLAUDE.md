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

## Transcribing Scanned PDFs

Learned from the *Families of Knapdale* project (2026-05).

### OCR Approach — Claude Vision (No External OCR Tool Needed)

The PDF was entirely scanned images with no text layer. Rather than Tesseract (which was not installed), the workflow was:

1. **Render pages to PNG with PyMuPDF (`fitz`).**
   - Install: `pip install pymupdf`
   - Survey pass at 2× zoom (fast overview); transcription pass at 4× zoom (readable detail).
   - Each PDF page showed two book pages side-by-side; crop or read both halves as needed.

   ```python
   import fitz
   doc = fitz.open("path/to/file.pdf")
   page = doc[0]  # 0-indexed
   mat = fitz.Matrix(4.0, 4.0)  # 4× zoom ≈ 400 DPI
   pix = page.get_pixmap(matrix=mat)
   pix.save("output.png")
   # Use doc.page_count (not doc.pages()) for page count
   ```

2. **Read PNGs with the `Read` tool** — Claude's vision reads the image and transcribes it directly. No `pytesseract` or other tool required.

3. **Extract images from PDF** — render the specific page at high zoom (3×) and crop if needed, then save to `astro/public/image/`.

### Workflow for Long Documents

- **Work one section at a time.** Large documents exceed Claude's output-token limit if attempted in one shot. Write a section, `Edit`/append to the file, confirm saved, then continue.
- **Survey first.** Render all pages at 2× and read them to map the structure before transcribing.
- **Re-render key pages at 4×** for detail when transcribing dense text.
- **Note scan anomalies** in the transcription (missing pages, handwritten notes, blank pages).
- **TOC anchor links**: Astro auto-generates heading IDs by lowercasing and hyphenating; write the TOC first with placeholder `#slugs`, then verify against actual headings at the end.

### Files from the Knapdale Transcription

- Rendered pages: `C:\Users\pabre\Downloads\knapdale_pages\` (2× survey) and `knapdale_zoom\` (4× detail)
- Cover image: `astro/public/image/knapdale-cover.png`
- Maps: `astro/public/image/knapdale-kintyre-map.png`, `knapdale-southwestern-scotland-map.png`
- Transcription: `astro/src/content/transcriptions/families-of-knapdale.md`
