# Project memory

## Product intent & audience

- Static personal research hub: "Tối ưu thiết kế thí nghiệm thích ứng theo phương pháp Bayesian" — intersection of Bayesian methods, adaptive experimental design, AI, scientific optimization, bio/scientific applications.
- Main language: Vietnamese. Tone: academic, concise, serious (Q1-overview style).
- Three pages: Giới thiệu (overview home), Học (blog), Cộng đồng (community cards). Contact is a minimal footer section with exactly: email, affiliation (UIT — ĐHQG TP.HCM), research group BioMed. No other personal info, credentials, or social links.

## Brand personality & voice

- Futuristic-fantasy yet scholarly, refined, not "gamey" or overly decorated. Sense of research-in-progress / building a knowledge foundation.

## Visual design & UX direction

- Dark background, soft cyan/teal glow accents, academic-modern aesthetic.
- Abstract hero visuals: animated node-network canvas, spatial grid, slow orbiting rings — pure CSS/canvas, no external images.
- Modern readable typography, subtle scroll-reveal animations, transparent-on-scroll navbar.
- Responsive desktop + mobile; reading-optimized article detail page.

## Decisions, constraints & rationale

- Static site (React + Vite, deployable on Bolt.new), componentized, no backend/CMS/admin.
- Markdown-driven blog: posts live as local `.md` files (with 3 short placeholder posts); workflow is Notion → export `.md` → add to folder → declare in post list → git push. Instructions for adding posts are in the README.
- Content policy: no invented profile details, achievements, publications, or beyond-scope content.

## Open questions & assumptions

- Assumed fixed cyan-on-dark palette; user hasn't confirmed color choices.
- Placeholder posts are temporary; future real content will come via the Markdown pipeline.
- Whether community cards should later link to real external communities (currently generic descriptions).