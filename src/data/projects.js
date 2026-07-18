// Single source of truth for both the Projects (case-study) page and the
// Playground (live-embed) page.
//
// To turn a "soon" card into a live, playable demo later:
//   1. Build/copy the app's static files into  public/demos/<id>/
//   2. Set  type: 'live'  and  embedSrc: '/demos/<id>/index.html'
//      (point at index.html explicitly — a bare directory URL gets caught by the
//       SPA router and would load this site instead of the demo)
//   3. Fill in the case-study fields (problem/solution/results) with real info.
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
    title: 'GymTracker (Mobile)',
    role: 'Solo build — in progress',
    scope: 'React Native / Expo mobile app',
    problem:
      'I train regularly and wanted a simple app to log workouts, track progress, and stay consistent.',
    solution:
      'A React Native (Expo) mobile app for logging exercises and sets. Because it is a native mobile app, it runs on a phone rather than in a browser frame.',
    results:
      'In progress. Mobile-only, so the Playground shows it as a described project rather than a live in-browser embed.',
    tags: ['React Native', 'Expo', 'Mobile'],
    type: 'soon',
    frame: 'phone',
    embedSrc: '',
    mobileOnly: true,
    links: { live: '', repo: '' },
  },
]

export default projects
