// Shared tech-stack list used by the Hero marquee and the About skills grid.
// `slug` maps to src/components/icons/brandPaths.js. Leave `slug` unset for
// skills that aren't a brand (e.g. Networking) — they render as plain chips.
const stack = [
  { label: 'JavaScript', slug: 'javascript' },
  { label: 'React', slug: 'react' },
  { label: 'React Native', slug: 'react' }, // React Native's official mark is the same atom
  { label: 'HTML5', slug: 'html5' },
  { label: 'CSS', slug: 'css' },
  { label: 'Vite', slug: 'vite' },
  { label: 'Java', slug: 'openjdk' }, // Java's own mark isn't distributable; OpenJDK stands in
  { label: 'Networking' },
  { label: 'AutoCAD', slug: 'autocad' },
]

export default stack
