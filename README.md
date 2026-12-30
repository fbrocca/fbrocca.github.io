# fabiobrocca.tech

Personal site of **Fabio Brocca**, Chief Product Officer. Built with
[Astro](https://astro.build), served by GitHub Pages at
**https://www.fabiobrocca.tech**.

The home page carries the whole story: a short introduction, work, media,
projects and contact. Only the resume and the book list are separate pages.
One ultramarine accent, and a route line through Padua, Charleston, Seattle
and Oslo whose ports open the matching job. Type is Archivo, condensed for
the big titles.

## Pages

| Route | What it is | Where the content lives |
| --- | --- | --- |
| `/` | Intro, work, media, projects, contact | `src/pages/index.astro`, `src/data/media.json`, `src/content/blog/*.md`, `src/data/projects.json` |
| `/resume/` | Full resume, printable | `src/pages/resume.astro` |
| `/books/` | Recommended books | `src/data/books.json` |
| `/blog/<slug>/` | One essay | `src/content/blog/*.md` |
| `/mac/` | Easter egg: a small piece of the old Macintosh desktop | `src/pages/mac.astro` |

`/media/`, `/projects/`, `/contact/` and `/blog/` redirect to the matching
section of the home page, so old links keep working.

## Adding things

**A podcast, keynote or video.** Add one entry to `src/data/media.json`:
`type` (`podcast`, `keynote` or `video`), `show`, `title`, `date` (`"2026"` or
`"2026-03"`), `summary`, and `links` (label to URL; the first link is the one
the title points at). To show one above the list with its artwork and a play
button, add `"featured": true` and `"youtube": "<video id>"`.

**An essay.** Create `src/content/blog/my-post.md`:

```markdown
---
title: "My post title"
description: "One sentence used for search and link previews."
date: 2026-08-01
tags: [product-leadership, ai]
---

Markdown content here.
```

It appears in Media and in the RSS feed at `/blog/my-post/`. Add `draft: true`
to keep it unpublished. You can also post from a phone: repo, Actions,
"New blog post", Run workflow. To import LinkedIn posts in bulk, run
`npm run import:linkedin -- path/to/Shares.csv` (see `scripts/`).

**A project.** Add an entry to `src/data/projects.json`: `name`, `year`,
`summary`, `links`. The first link is the one the name points at.

**A book.** Add an entry to `src/data/books.json`. Covers load from Open
Library by ISBN; to host one yourself, drop `public/images/books/<slug>.jpg`.

**The resume PDF.** Drop a file at `public/resume.pdf` and the resume page
links to it. Without it, the page offers "Print or save as PDF", which uses a
print stylesheet.

## The pixel portrait

The portrait on the home page is drawn from a 48 by 48 character map in
`src/components/PixelPortrait.astro`: one character per pixel, with the
colours listed above it. Edit the rows to change the likeness, or drop a
pixel-art image at `public/images/portrait.png` and pass
`src="/images/portrait.png"` to `<PixelPortrait />` in `src/pages/index.astro`.

## The link preview image

`public/og.png` (1200 by 630) is what LinkedIn, Slack and iMessage show when
the site is shared. Replace the file to change it.

## The games

Wolfenstein 3D and Prince of Persia moved to their own repository,
[fbrocca/retro-games](https://github.com/fbrocca/retro-games), served at
https://www.fabiobrocca.tech/retro-games/ and listed under Projects.

## Local development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

Pushing to `main` deploys through GitHub Actions in about two minutes.

## Structure

```
src/
  pages/           routes
  layouts/         Base.astro (header, nav, footer)
  components/      PixelPortrait, Redirect
  styles/          site.css (shared), home.css (home page only)
  lib/media.ts     merges essays and media.json into one list
  data/            media, projects, books
  content/blog/    essays (markdown)
public/
  fonts/           ChicagoFLF.woff2, used only by the /mac/ easter egg
```
