# Nestly Case Study + Project Data Model Extension — Design

## Context

The portfolio's Projects page renders case-study cards from `src/data/projects.js`,
driven by a `type` field with three values today:

- `'live'` — runs in-browser via an iframe on the Playground page (`embedSrc`
  points at a static build copied into `public/demos/<id>/`). `ProjectCard`
  shows a "Try it live →" button linking to `/playground`.
- `'download'` — a native app that can't run in a browser frame (e.g.
  GymTracker, an Expo/Android build). `ProjectCard` shows a "Download →"
  button linking to `project.downloadUrl`.
- everything else — implicitly treated as "not shippable yet." `ProjectCard`
  computes this as `isSoon = !isLive && !isDownload` (no explicit `'soon'`
  check), and `Playground.jsx` computes its own "Coming soon" bucket the same
  implicit way: `soon = projects.filter(p => p.type !== 'live' && p.type !== 'download')`.

Nestly (a real, deployed Airbnb-style booking platform — Vite/React frontend
on Vercel, Node/Express + Prisma API on Render, Supabase Postgres) doesn't fit
any of these: it's genuinely live and shippable, but it isn't embedded in an
iframe (it's a multi-page app with its own backend, not a compact widget) and
it isn't a native download. Using the current implicit "anything else" bucket
would misrepresent it as unfinished/in-progress.

## Goals

- Add Nestly as a Projects-page case study, linking out to its live site.
- Do this without Nestly appearing on the Playground page (not embedded).
- Fix the underlying gap: introduce an explicit fourth project type for
  "live and deployed, but not embeddable" instead of overloading the
  existing implicit catch-all — so a future project (or a typo'd `type`
  value) doesn't silently get miscategorized as "in progress."
- While touching GymTracker's data (now that its repo is public), add its
  GitHub link — it currently has none.

## Non-Goals

- No screenshots/images on case-study cards — the existing `ProjectCard`
  design is text-only; adding image support is out of scope here.
- No changes to the Playground page's live-embed pattern itself.
- No automated tests — this repo has no test suite (`package.json` has no
  `test` script); verification is lint + build + manual browser check,
  matching how the rest of this project is validated.

## Design

### 1. New `type: 'external'`

Add a fourth value to the `type` union documented in `projects.js`'s header
comment: `'external'` — live and deployed on its own domain, links out
directly instead of routing through the in-page Playground.

```js
//   'external' — live and deployed, but not embeddable in an iframe (has its
//                own backend/domain). Requires `links.live`. Shows the same
//                "live" status as `'live'`, but its Projects-page CTA links
//                out directly instead of to /playground.
```

### 2. `ProjectCard.jsx`: explicit type checks

Replace the implicit soon-detection with explicit checks for all four types,
and add the `'external'` CTA branch:

```js
const isLive = project.type === 'live'
const isExternal = project.type === 'external'
const isDownload = project.type === 'download'
const isSoon = project.type === 'soon'

const statusClass = isLive || isExternal ? 'status-on' : isDownload ? 'status-download' : 'status-progress'
const statusLabel = isLive || isExternal ? 'live' : isDownload ? 'downloadable' : 'in progress'
```

In the actions block, add an `isExternal` branch alongside the existing
`isLive` one:

```jsx
{isLive && (
  <Link to="/playground" className="btn btn-accent">
    Try it live →
  </Link>
)}
{isExternal && project.links?.live && (
  <a className="btn btn-accent" href={project.links.live} target="_blank" rel="noreferrer">
    Visit site →
  </a>
)}
```

The existing repo-link button (`project.links?.repo && (...)`) is unchanged
and unconditional on type — it'll now also render for GymTracker once its
`repo` link is added (see §4).

`isSoon` becoming an explicit `project.type === 'soon'` check (instead of
`!isLive && !isDownload`) means every type must now be listed by name — this
is the deliberate fix for the miscategorization gap described in Context.

### 3. `Playground.jsx`: explicit `soon` filter

```js
const live = projects.filter((p) => p.type === 'live')       // unchanged
const soon = projects.filter((p) => p.type === 'soon')       // was: type !== 'live' && type !== 'download'
const downloadable = projects.filter((p) => p.type === 'download') // unchanged
```

This is the Playground-side half of the same fix: without it, `'external'`
entries would fall through into the "Coming soon" grid, which is wrong —
Nestly should not appear on the Playground page at all.

### 4. Data: new Nestly entry + GymTracker repo link

Append to the `projects` array in `src/data/projects.js`:

```js
{
  id: 'nestly',
  title: 'Nestly',
  role: 'Solo build — full-stack',
  scope: 'React, Node/Express, PostgreSQL (Prisma + Supabase)',
  problem:
    'I wanted to move past static demos and build something with a real backend and database — not a portfolio piece pretending to be a product.',
  solution:
    'An Airbnb-style lodging platform: animated landing page, listing search with location/price/guest filters, a grid/map toggle (Leaflet), and listing detail pages — backed by a real Postgres database via a separate Express + Prisma API.',
  results:
    'Live end-to-end on real infrastructure: a Vite/React frontend on Vercel talking to a Node/Express + Prisma API on Render, seeded with real listing data in Supabase Postgres.',
  tags: ['React', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Leaflet'],
  type: 'external',
  links: {
    live: 'https://nestly-gold.vercel.app',
    repo: 'https://github.com/Autumn-mizaki/Nestly',
  },
},
```

`frame`/`embedSrc` are intentionally omitted — those fields only matter for
`type: 'live'` entries consumed by `Playground.jsx`'s `DeviceFrame`.

GymTracker's existing entry gets one field added, nothing else changes:

```js
links: { live: '', repo: 'https://github.com/Autumn-mizaki/GymTracker' },
```

## Verification

- `npm run lint` — no new violations.
- `npm run build` — succeeds.
- Manual browser check: `/projects` shows the Nestly card with a "Visit site →"
  button opening `https://nestly-gold.vercel.app` in a new tab, and GymTracker's
  card now also shows a "GitHub" button; `/playground` does not show Nestly
  anywhere (not in the live grid, not in "Coming soon").

## Out of Scope / Deferred

- Screenshots or richer media on case-study cards.
- Any change to how `'live'`/embedded demos work.
