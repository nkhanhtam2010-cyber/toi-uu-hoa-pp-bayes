# Project memory

## Product intent & audience

- Static personal research hub: "Tối ưu thiết kế thí nghiệm thích ứng theo phương pháp Bayesian" — Bayesian methods, adaptive experimental design, AI, scientific optimization, bio/scientific applications.
- Main language: Vietnamese. Tone: academic, concise, serious.
- Three pages: Giới thiệu (home), Học (blog), Cộng đồng (community cards). Footer contact limited to: email, affiliation (UIT — ĐHQG TP.HCM), research group BioMed. No other personal info or social links.

## Brand personality & voice

- Futuristic-fantasy yet scholarly, refined, not "gamey" or overly decorated. Sense of research-in-progress / building a knowledge foundation.

## Visual design & UX direction

- Dark background, academic-modern aesthetic with multi-color accent palette (teal, cyan, gold, coral).
- All text must be forced to light tones; nothing may fall back to browser-default black/dark (user explicitly complained about black text earlier). Key fixes:
  - Restored lost `:root` CSS variables and `html`/`body` base rules that had been truncated from `index.css`.
  - Body text: bright slate-blue light tones; headings: bright jade-white; hero description and lead paragraphs in a distinctly brighter blue tone.
  - Accents (cyan, teal, gold, coral) used for tags, article headings, bold/italic emphasis; scrollbar and selection styled to cyan tones.
- Gradient text on main headings/page titles; hero gradient slowly animates. Post tags rotate the 4 accent colors; card titles gradient + glow border on hover. Article styling: gradient-underlined section headings, teal bold, gold italics, gold bullet markers.
- Abstract hero visuals: animated node-network canvas, spatial grid, orbiting rings — pure CSS/canvas, no external images. Subtle scroll-reveal, transparent-on-scroll navbar. Responsive desktop + mobile; reading-optimized article page.

## Decisions, constraints & rationale

- Static site (React + Vite, deployable on Bolt.new), componentized, no backend/CMS/admin.
- Blog publishing workflow (upgraded): fully automatic — drop a `.md` file into `src/content/posts/` and it appears on the site, no code edits needed.
  - Naming: `YYYY-MM-DD-ten-bai-viet.md`; date prefix controls sort order, rest becomes the URL slug.
  - Front matter fields: `title`, `excerpt`, `date`, `tags`, `readingTime` (comma-separated tags string); body follows after `---` as normal Markdown.
  - Latest post shows first on "Học" page; related posts suggested in a "Đọc tiếp" section per article. Instructions also documented in README.
- Earlier workflow (manual declaration in post list, Notion → export `.md` → git push) has been superseded by the auto-discovery mechanism.
- Content policy: no invented profile details, achievements, or publications.
- Lesson: `index.css` was found truncated (missing `:root` and base rules) after earlier edits — verify CSS file integrity and re-add missing blocks rather than assuming selectors matched.
- User preference: bright, clearly visible text on dark background over subtle/low-contrast defaults.

## Open questions & assumptions

- Exact color preferences beyond "brighter, not black" not confirmed; user previously open to purple/green tone shifts.
- Placeholder posts are temporary; real content will come via the Markdown pipeline.
- Whether community cards should later link to real external communities (currently generic descriptions).