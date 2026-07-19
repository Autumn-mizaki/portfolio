// Single source of truth for both the Projects (case-study) page and the
// Playground (live-embed) page.
//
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
//
// `frame` controls the DeviceFrame chrome shape: 'browser' or 'phone'.

const projects = [
  {
    id: 'calculator',
    title: 'Glass Calculator',
    role: 'Solo build — design & front-end',
    scope: 'Vanilla HTML / CSS / JavaScript',
    problem:
      'I wanted a first "real" front-end project to practice DOM manipulation and layout — something small but fully working, not a tutorial clone.',
    solution:
      'Built a calculator from scratch: a CSS grid keypad, a glassmorphism display, and plain JS handling input, sign toggle, percentage, and evaluation.',
    results:
      'A polished, fully-working web app — and the piece that taught me event handling and state. It ships as a live demo you can use on the Playground page.',
    tags: ['HTML', 'CSS', 'JavaScript', 'DOM'],
    type: 'live',
    frame: 'phone',
    embedSrc: '/demos/calculator/index.html',
    links: {
      live: '/demos/calculator/index.html',
      repo: '', // add GitHub URL when published
    },
  },
  {
    id: 'code-explainer',
    title: 'Code Explainer',
    role: 'Solo build — in progress',
    scope: 'Web app (planned)',
    problem:
      'Beginners paste code they do not understand. I want a tool that explains a snippet line by line in plain language.',
    solution:
      'Planned as a client-side web app: paste code, pick a language, and get a readable walkthrough. Currently scaffolding the UI.',
    results: 'In progress — check back soon.',
    tags: ['Web App', 'UI'],
    type: 'soon',
    frame: 'browser',
    embedSrc: '',
    links: { live: '', repo: '' },
  },
  {
    id: 'game',
    title: 'Browser Game',
    role: 'Solo build — in progress',
    scope: 'Canvas / JavaScript game (planned)',
    problem:
      'I want to learn game loops, input handling, and simple physics by building a small playable browser game.',
    solution:
      'Planned as a lightweight canvas game that runs entirely in the browser — no install, just play.',
    results: 'In progress — check back soon.',
    tags: ['Canvas', 'JavaScript', 'Game'],
    type: 'soon',
    frame: 'browser',
    embedSrc: '',
    links: { live: '', repo: '' },
  },
  {
    id: 'gym-tracker',
    title: 'GymTracker',
    role: 'Solo build — mobile app',
    scope: 'React Native / Expo, Android',
    problem:
      'I train regularly and wanted a simple app to log workouts, track progress, and stay consistent.',
    solution:
      'A React Native (Expo) app for logging exercises and sets, with local storage so your history is always on-device.',
    results:
      'Downloadable as an Android build — it is a native app, so it installs on your phone rather than running in a browser frame.',
    tags: ['React Native', 'Expo', 'Android'],
    type: 'download',
    frame: 'phone',
    mobileOnly: true,
    downloadUrl: 'https://expo.dev/accounts/alyazzxd/projects/GymTracker/builds/c6e1d079-f7c5-4725-bb4a-6c0926834c4b',
    links: { live: '', repo: 'https://github.com/Autumn-mizaki/GymTracker' },
  },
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
  {
    id: 'lifehub',
    title: 'LifeHub',
    role: 'Solo build — mobile app & design system',
    scope: 'React Native / Expo, TypeScript, local SQLite',
    problem:
      'My tasks, calendar, and daily to-dos were scattered across generic productivity apps that all look and animate the same way — I wanted one calm, private, on-device app for the small stuff, with a visual identity that actually felt considered rather than templated.',
    solution:
      'A Today dashboard, Tasks, and Calendar, backed entirely by local SQLite — no account, no backend, no network calls. The whole interface runs on a from-scratch design system I call "Carbon Ledger": bone-paper surfaces, monospace headers for dates and labels, Georgia serif for task text, and exactly one user-selectable accent color reserved only for "today/overdue" flags — never decorative. Every animation ties back to a literal pen-and-paper metaphor instead of generic fades: finishing a task draws an actual ink strike across the text, and the checkbox gets a hand-drawn tick rather than a filled checkmark.',
    results:
      'The full design system (Settings with 9 selectable accent themes, onboarding, a date-specific task flow, a light non-gamified daily "nudge", haptic feedback on completion, and an app-icon concept reusing the checkbox tick) is designed and validated in an interactive prototype. The real Expo app is now in active development — data models, SQLite repositories, calendar/reminder logic, and local notifications are being built first, with screens to follow.',
    tags: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Reanimated'],
    type: 'soon',
    frame: 'phone',
    mobileOnly: true,
    embedSrc: '',
    links: { live: '', repo: '' },
  },
]

export default projects
