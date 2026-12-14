# Project memory

## Product intent & audience

- Static personal research hub: "Tối ưu thiết kế thí nghiệm thích ứng theo phương pháp Bayesian" — Bayesian methods, adaptive experimental design, AI, scientific optimization, bio/scientific applications.
- Main language: Vietnamese. Tone: academic, concise, serious.
- Three pages: Giới thiệu (home), Học (blog), Cộng đồng (community cards). Footer contact limited to: email, affiliation (UIT — ĐHQG TP.HCM), research group BioMed. No other personal info or social links.

## Brand personality & voice

- Futuristic-fantasy yet scholarly, refined, not "gamey" or overly decorated. Sense of research-in-progress / building a knowledge foundation.

## Visual design & UX direction

- Dark background, academic-modern aesthetic with soft cyan/teal glow accents.
- User asked for more eye-catching text colors → adopted a richer multi-color accent palette (teal, cyan, gold, coral):
  - Gradient text on main headings and page titles; hero gradient slowly animates.
  - Post tags rotate 4 colors (teal, cyan, gold, coral).
  - Card titles get gradient color + matching glow border on hover.
  - Article styling: gradient-underlined section headings, teal bold emphasis, gold italics, gold bullet markers.
  - Footer tagline uses gradient text; email link cyan with hover shift.
- Kept dark background and sufficient contrast; intentionally not overly flashy.
- Abstract hero visuals: animated node-network canvas, spatial grid, slow orbiting rings — pure CSS/canvas, no external images.
- Subtle scroll-reveal animations, transparent-on-scroll navbar. Responsive desktop + mobile; reading-optimized article detail page.

## Decisions, constraints & rationale

- Static site (React + Vite, deployable on Bolt.new), componentized, no backend/CMS/admin.
- Markdown-driven blog: posts as local `.md` files (3 placeholder posts); workflow Notion → export `.md` → add to folder → declare in post list → git push. Instructions in README.
- Content policy: no invented profile details, achievements, or publications.
- Palette expanded beyond fixed cyan-on-dark per user request; user open to further shifts (e.g. purple or green tones) if wanted.

## Open questions & assumptions

- Multi-color accent palette inferred from "more eye-catching colors"; exact color preferences not confirmed by user.
- Placeholder posts are temporary; real content will come via the Markdown pipeline.
- Whether community cards should later link to real external communities (currently generic descriptions).