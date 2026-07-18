# Portfolio + Live App Playground — Design Spec

**Date:** 2026-07-18
**Owner:** Erin Kim P. Dungo
**Status:** Approved — building v1

## Goal

Evolve the existing React + Vite portfolio scaffold into a complete personal
portfolio for an **App & Web Developer**, with a fancy animated landing page and
a **Playground** page where visitors run the owner's apps live in the browser.

## Constraints & reality

- Only finished, embeddable web apps today are calculators. `code-explainer`,
  `game`, and other folders are empty stubs. No fake demos or fabricated metrics.
- No professional photo, résumé PDF, real testimonials, certs, or social URLs are
  in hand yet. Every such section is built fully but seeded with **clearly-labeled
  placeholders** the owner swaps later.
- Static front-end only. Contact form uses **mailto compose** (no backend).

## Stack

- Keep: React 19, Vite 8, React Router 7, Dracula dark theme
  (`#282A36` bg, `#50FA7B` green, `#BD93F9` purple, `#FF79C6` pink),
  JetBrains Mono + Inter.
- Add: `motion` (Framer Motion) for page transitions, scroll reveals, spring hovers.
- Reuse: existing `public/icons.svg` sprite (github, x, discord icons) + favicon.

## Site map

| Route | Page | Covers |
|-------|------|--------|
| `/` | Home / Hero | Name + pronouns, "App & Web Developer" niche, tagline, CTA, network-diagram nav |
| `/about` | About | Journey, hard+soft skills (Skills page folds in), hobbies + normal photo, résumé PDF download |
| `/projects` | Projects | Case-study cards: title/role/scope, process & problem, results, visuals + links |
| `/playground` | Playground | Live device-frame iframe embeds + "coming soon" cards |
| `/testimonials` | Social Proof | Testimonials + certifications/awards |
| `/contact` | Contact | Email (copy), social links, mailto contact form, CTA |

Navigation: slim persistent top nav + mobile menu on all pages; hero network
diagram stays as the landing centerpiece.

## Data-driven content

- `src/data/projects.js` — array of `{ id, title, role, scope, problem, solution,
  results, tags, type: 'live' | 'soon', embedSrc, links: { live, repo } }`.
  Projects and Playground both read this. Flip `type: 'soon' → 'live'` + set
  `embedSrc` to upgrade a card to a real embed later. First live entry = the glass
  calculator at `/demos/calculator/`.
- `src/data/testimonials.js` — `{ testimonials: [...], certifications: [...] }`,
  seeded with clearly-marked SAMPLE content.

## Components

- `NavBar.jsx` — persistent top nav, active-route highlight, mobile hamburger menu.
- `PageTransition.jsx` — motion wrapper (fade/slide), respects reduced-motion.
- `DeviceFrame.jsx` — browser/phone chrome around a sandboxed `<iframe>`; loading
  spinner, Reload button, Open-in-new-tab fallback.
- `ProjectCard.jsx` — renders case-study card; "soon" variant is dimmed/dashed.
- Pages: `Hero.jsx` (edit), `About.jsx` (edit: merge skills + photo + résumé),
  `Projects.jsx` (edit: case studies), `Playground.jsx` (new), `Testimonials.jsx`
  (new), `Contact.jsx` (edit: form + socials + CTA).

## Serving demos

Static calculator files copied into `public/demos/calculator/`; iframe `src` points
there. Relative asset paths work under the subfolder. No build step for demos.

## Animations

- Page transitions via `AnimatePresence` keyed on route.
- Scroll reveals via `whileInView` on cards/sections.
- Spring hover lifts on project cards & skill tags.
- All gated by `prefers-reduced-motion` → reduce to simple fades / none.

## Placeholders the owner replaces

- `public/photo.jpg` — normal photo (styled placeholder until provided).
- `public/resume.pdf` — one-page CV (stub until provided).
- Social URLs + testimonials/certs — sample values in data files.

## Verification

Manual pass via `npm run dev` + `npm run build`:
1. `build` completes with no errors.
2. Every route renders; nav works desktop + mobile.
3. Calculator actually runs inside its device frame; Reload + Open-in-tab work.
4. Contact form opens mailto with prefilled subject/body.
5. Animations play; `prefers-reduced-motion` disables them.
6. Responsive at ~375px width — no horizontal scroll.
