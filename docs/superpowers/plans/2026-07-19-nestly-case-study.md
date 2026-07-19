# Nestly Case Study + Project Data Model Extension — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Nestly as a Projects-page case study that links out to its live site, without it appearing on the Playground page, by introducing an explicit `type: 'external'` project type — and give GymTracker's card a GitHub link now that its repo is public.

**Architecture:** All changes live in three existing files: the shared project data array (`src/data/projects.js`), the case-study card component (`src/components/ProjectCard.jsx`), and the Playground page (`src/components/Playground.jsx`). No new files, no new routes, no new dependencies.

**Tech Stack:** React 19, Vite, no test runner in this repo (verification is `npm run lint` + `npm run build` + manual browser check).

## Global Constraints

- `type` union is now exactly four values: `'live'`, `'external'`, `'download'`, `'soon'` — every branch that switches on `type` must handle all four explicitly, no implicit catch-alls — spec §1-3.
- `'external'` entries must NOT appear on the Playground page (neither the live-embed grid nor the "Coming soon" grid) — spec §3.
- No screenshots/images, no automated tests, no changes to the `'live'`/embedded-demo pattern — spec "Non-Goals".
- `frame`/`embedSrc` are omitted on the Nestly entry (only meaningful for `type: 'live'`) — spec §4.

---

### Task 1: Add `'external'` type, wire it through ProjectCard/Playground, add Nestly + GymTracker data

**Files:**
- Modify: `src/data/projects.js`
- Modify: `src/components/ProjectCard.jsx`
- Modify: `src/components/Playground.jsx`

**Interfaces:**
- Consumes: existing `projects` array shape (`id, title, role, scope, problem, solution, results, tags, type, frame, embedSrc, links, downloadUrl, mobileOnly`).
- Produces: no new exports — this task only adds a new legal value (`'external'`) to the existing `type` field and one new data entry (`id: 'nestly'`), plus one field addition to the existing `id: 'gym-tracker'` entry.

- [ ] **Step 1: Update the type-union doc comment in `projects.js`**

At the top of `src/data/projects.js`, the comment currently reads:

```js
// `type` is one of:
//   'live'     — runs in-browser. Requires `embedSrc` pointing at
//                /demos/<id>/index.html (build/copy the static files into
//                public/demos/<id>/ first — point at index.html explicitly,
//                a bare directory URL gets caught by the SPA router and
//                loads this site instead of the demo).
//   'download' — a native app that can't run in a browser iframe. Requires
//                `downloadUrl` (an EAS build page, APK link, or store listing).
//   'soon'     — not built/shippable yet, no link.
```

Replace it with:

```js
// `type` is one of:
//   'live'     — runs in-browser. Requires `embedSrc` pointing at
//                /demos/<id>/index.html (build/copy the static files into
//                public/demos/<id>/ first — point at index.html explicitly,
//                a bare directory URL gets caught by the SPA router and
//                loads this site instead of the demo).
//   'external' — live and deployed, but not embeddable in an iframe (has its
//                own backend/domain). Requires `links.live`. Shows the same
//                "live" status as `'live'`, but its Projects-page CTA links
//                out directly instead of to /playground. Never appears on
//                the Playground page.
//   'download' — a native app that can't run in a browser iframe. Requires
//                `downloadUrl` (an EAS build page, APK link, or store listing).
//   'soon'     — not built/shippable yet, no link.
```

- [ ] **Step 2: Add the Nestly entry to `projects.js`**

Append this object to the `projects` array (after the `gym-tracker` entry, before the closing `]`):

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

- [ ] **Step 3: Add GymTracker's repo link**

In the existing `gym-tracker` entry in `src/data/projects.js`, change:

```js
    links: { live: '', repo: '' },
```

to:

```js
    links: { live: '', repo: 'https://github.com/Autumn-mizaki/GymTracker' },
```

- [ ] **Step 4: Update `ProjectCard.jsx`'s type checks**

In `src/components/ProjectCard.jsx`, the function currently starts:

```js
function ProjectCard({ project }) {
  const isLive = project.type === 'live'
  const isDownload = project.type === 'download'
  const isSoon = !isLive && !isDownload

  const statusClass = isLive ? 'status-on' : isDownload ? 'status-download' : 'status-progress'
  const statusLabel = isLive ? 'live' : isDownload ? 'downloadable' : 'in progress'
```

Replace those five lines with:

```js
function ProjectCard({ project }) {
  const isLive = project.type === 'live'
  const isExternal = project.type === 'external'
  const isDownload = project.type === 'download'
  const isSoon = project.type === 'soon'

  const statusClass = isLive || isExternal ? 'status-on' : isDownload ? 'status-download' : 'status-progress'
  const statusLabel = isLive || isExternal ? 'live' : isDownload ? 'downloadable' : 'in progress'
```

- [ ] **Step 5: Add the "Visit site →" CTA branch**

In the same file, the actions block currently reads:

```jsx
        <div className="project-actions">
          {isLive && (
            <Link to="/playground" className="btn btn-accent">
              Try it live →
            </Link>
          )}
          {isDownload && project.downloadUrl && (
```

Insert a new branch between the `isLive` block and the `isDownload` block:

```jsx
        <div className="project-actions">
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
          {isDownload && project.downloadUrl && (
```

Also update the top-of-file comment (lines 6-8) to mention the new type:

```js
// `type: 'live'` gets an accent status + a "Try it live" link to the Playground.
// `type: 'external'` gets the same accent "live" status + a "Visit site" link straight to the deployed app.
// `type: 'download'` gets a status + a "Download" link (native apps, can't embed).
// `type: 'soon'` renders dimmed with a dashed border.
```

- [ ] **Step 6: Update `Playground.jsx`'s `soon` filter**

In `src/components/Playground.jsx`, change:

```js
  const live = projects.filter((p) => p.type === 'live')
  const soon = projects.filter((p) => p.type !== 'live' && p.type !== 'download')
  const downloadable = projects.filter((p) => p.type === 'download')
```

to:

```js
  const live = projects.filter((p) => p.type === 'live')
  const soon = projects.filter((p) => p.type === 'soon')
  const downloadable = projects.filter((p) => p.type === 'download')
```

- [ ] **Step 7: Lint**

Run: `npm run lint` (from `portfolio/`)
Expected: no errors.

- [ ] **Step 8: Build**

Run: `npm run build` (from `portfolio/`)
Expected: build succeeds with no errors.

- [ ] **Step 9: Manual browser verification**

Run: `npm run dev`, open the printed localhost URL.

- Go to `/projects`: confirm a "Nestly" card appears with role "Solo build — full-stack", a "● live" status badge, a "Visit site →" button that opens `https://nestly-gold.vercel.app` in a new tab, and a "GitHub" button linking to `https://github.com/Autumn-mizaki/Nestly`.
- On the same page, confirm the GymTracker card now also shows a "GitHub" button linking to `https://github.com/Autumn-mizaki/GymTracker`, alongside its existing "Download →" button.
- Go to `/playground`: confirm Nestly does NOT appear anywhere (not in the live-embed grid, not in "Coming soon") — only the calculator (live), GymTracker (download), and Code Explainer / Browser Game (soon) should be present.

- [ ] **Step 10: Commit**

```bash
git add src/data/projects.js src/components/ProjectCard.jsx src/components/Playground.jsx
git commit -m "Add Nestly case study via new 'external' project type"
```
