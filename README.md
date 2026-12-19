# aidan79225.github.io

Aidan's personal blog and small web tools, built with [Astro](https://astro.build/).
Live at **https://aidan79225.github.io**.

> Migrated from Jekyll to Astro; the blog is content-collection driven with a
> three-layer taxonomy (category / tags / series), plus a few standalone tools.
> Written in Traditional Chinese, with opt-in English translations under `/en/`.

## Tech stack

- **Astro 6** — static site generation
- **React 19** via `@astrojs/react` — for interactive islands (when needed)
- **Tailwind CSS v4** (`@tailwindcss/vite`) + `@tailwindcss/typography` — dark theme
- **KaTeX** (`remark-math` + `rehype-katex`) for math; **Shiki** (built in) for code highlighting
- **utterances** for comments (GitHub issues)
- Deployed to **GitHub Pages** via **GitHub Actions**

## Requirements

- **Node.js ≥ 22.12** (required by Astro 6)
- npm

## Local development

```bash
npm install
npm run dev       # dev server at http://localhost:4321
npm run build     # build to ./dist
npm run preview   # preview the production build
```

## Project structure

```
src/
  content/
    blog/                 # blog posts (markdown)
    guides/               # evergreen guides (markdown)
  content.config.ts       # collection schemas (blog, guides)
  pages/                  # routes (see below)
  layouts/                # BaseLayout, PostLayout
  components/             # Nav, AuthorCard, Comments
  data/author.ts          # author info for the post author card
  styles/                 # global.css (theme tokens), tools.css
public/assets/images/     # static assets (avatar, …)
public/images/white-dew/  # the novel's illustrations (all rights reserved; written by the exporter in the letscook repo, not by hand)
.github/workflows/        # deploy.yml (GitHub Pages)
.claude/skills/           # project skills (e.g. writing-blog-post)
```

## Content model

Two collections (`src/content.config.ts`):

- **`blog`** — `title`, `date`, `category` (`tech` | `fiction`), `tags?`, `series?`, `seriesOrder?`, `comments` (default `true`), `commentsIssue?`, `translationOf?` (English posts only)
- **`guides`** — `title`, `description`

Three-layer taxonomy:

| Layer | Role |
|---|---|
| **category** (`tech` \| `fiction`) | coarse bucket, drives the top nav: `tech` lists at `/tech/` (newest first), `fiction` — chapters of the serialised novel 《霧港白露》 — at `/fiction/` (in series order) |
| **tags** | cross-cutting topics, browsable at `/tags/` and `/tags/<tag>/` |
| **series** | ordered series (e.g. the *成為 Tech Leader* reading notes, or the novel's chapters) — renders a series box + prev/next in each post |

## Routes

- `/` — home (recent posts)
- `/blog/<slug>/` — a post
- `/start/` — start-here map; every series has an anchor (`/start/#<slug>`, metadata in `src/data/series.ts`)
- `/tech/` — category listing
- `/fiction/` — the serialised novel, chapters in reading order
- `/tags/`, `/tags/<tag>/` — tag browse
- `/guides/`, `/guides/<slug>/` — guides (e.g. `/guides/odoo-usage-guide/`)
- `/about/`
- `/tools/` — landing for the interactive tools
- `/en/…` — English side: every route exists (real translations, or the zh content as a canonical-tagged fallback; see below)
- `/rss.xml`, `/404`

### Tools

- `/metronome/` — adjustable metronome
- `/rummikub-timer/` — board-game turn timer (with fullscreen)
- `/lottery/` — reproducible parking-space lottery (seeded RNG + Excel export)
- `/mbti96/` — 96-question MBTI quiz (standalone editorial design)
- `/claude/` — Claude Code usage showcase (self-contained page in `public/claude/`, generated outside this repo)

## Writing posts

New posts live in `src/content/blog/*.md`. The format and conventions are captured
in the project skill `.claude/skills/writing-blog-post/SKILL.md`. In short:

- A **summary clearer than the source** + a **concrete personal reflection**.
- Set `series` + `seriesOrder` for series posts; use **ASCII slugs** for `tags`.
- Inline `<svg>` / raw HTML must contain **no blank lines** (a blank line breaks it
  into a code block).
- Math: `$…$` / `$$…$$`. Verify with `npm run build`.

## English translations (i18n)

The site's native language is zh-Hant at unprefixed URLs; English is a per-post
opt-in translation, not a full mirror. To translate a post, drop a same-named
file in `src/content/blog/en/` with `translationOf: <original-slug>` in its
front matter — it ships at `/en/blog/<slug>/`, gets listed on `/en/`, and the
pair links to each other (switcher banner + `hreflang` alternates). Every
route also exists under `/en/`: untranslated pages fall back to the zh-Hant
content with a notice bar and a canonical link to the zh URL, and in-page
links keep the `/en/` prefix so navigation never drops out of the English
side. `npm run og` (also run by the pre-commit hook) renders an English share
image per translation. Full workflow and architecture notes:
[`docs/i18n.md`](./docs/i18n.md).

## Deployment

Pushing to `master` triggers `.github/workflows/deploy.yml` (`withastro/action`
on Node 22) → GitHub Pages. No manual step needed.

## License

This repository is **dual-licensed**:

| Part | License |
|---|---|
| **Site source code** (everything except `src/content/` and the novel's illustrations) | [MIT](./LICENSE) |
| **Articles & guides** (`src/content/`, except fiction) — text and original diagrams | [CC BY 4.0](./LICENSE-CONTENT.md) |
| **Fiction** (`category: fiction` — the novel 《霧港白露》 / *White Dew of Fog Harbour*, with its illustrations in `public/images/white-dew/`) | [All rights reserved](./LICENSE-CONTENT.md#fiction--all-rights-reserved) |

Reuse the code freely under MIT; share or adapt the writing under CC BY 4.0 with
attribution. The novel is not CC-licensed: link to it and quote short passages
with attribution, but ask before redistributing, adapting or translating it.
Quoted book material, the MBTI questionnaire, and other third-party assets
remain their owners' and are covered by neither license.
