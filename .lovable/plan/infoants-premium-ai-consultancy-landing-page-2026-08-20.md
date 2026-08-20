# InfoAnts — Premium AI Consultancy Landing Page

A single, immersive landing page at `/` for InfoAnts, built as stacked full-width cinematic sections with a Midnight Indigo palette and Space Grotesk / DM Sans typography.

## Look and feel

- Palette: near-black navy background (#0a0a1a), deep panel navy (#141432), indigo depth (#1e1e5a), electric indigo accent (#4f46e5) for CTAs, glows and gradient text.
- Typography: Space Grotesk for headings (tight tracking, large display sizes), DM Sans for body.
- Texture: subtle animated grid/particle "ant trail" motif in the hero, soft indigo glow orbs, glass panels with hairline borders, restrained scroll-reveal motion (no fade-in on every element).

## Page sections (top to bottom)

1. **Sticky nav** — InfoAnts wordmark, anchor links (Services, Approach, About, Contact), one accent CTA "Talk to us".
2. **Hero** — full-viewport. Display headline about AI-powered software built for global businesses, one-line description, single primary CTA to contact, animated abstract AI/network visual behind.
3. **Trust strip** — compact band of capability keywords (Artificial Intelligence, Machine Learning, Web, Mobile, E-Learning).
4. **Services** — three full-width feature bands, one per service with generated visual: Mobile Applications (Python, Flutter, React Native, Swift), E-Learning Content (360-degree design approach), Web Applications (value-added, cost-effective, quality).
5. **AI capability section** — how InfoAnts adds AI to existing applications and operations; short supporting points.
6. **About / founder** — company story ("innovative minds whose passion outcrosses the age bar") and Meenakshi Kaul, Founder & CEO.
7. **Contact** — phone +91 98105 02599, <info@infoants.co.in>, office address C919, Noida One, B-8, Sector 62, Noida - 201309, link to the Google Business Profile, plus a large accent CTA. Simple contact form is mailto-based (no backend).
8. **Footer** — minimal: wordmark, contact essentials, copyright.

## Technical notes

- Rewrite `src/routes/index.tsx` (replaces the placeholder). Sections as components under `src/components/sections/`.
- Design tokens added to `src/styles.css` (`:root` + `@theme inline`) in oklch — no hardcoded color utilities in components.
- Space Grotesk + DM Sans loaded via `<link>` tags in `src/routes/__root.tsx`; font tokens registered in `@theme`.
- Motion via `motion/react` for scroll reveals and hero animation.
- Hero and service visuals generated as images into `src/assets/` and imported.
- SEO: route-level `head()` on `/` with InfoAnts-specific title, description, og/twitter tags, canonical to <https://infoants.co.in>, plus JSON-LD `Organization`/`LocalBusiness` (address, phone, founder). Single H1, semantic sections, alt text.
- No backend/Cloud needed — static page, contact via mailto/tel links.

## Not included

- No blog, portfolio, testimonials, pricing, or fake client logos (nothing invented beyond supplied content).
