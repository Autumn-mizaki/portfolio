import brandPaths from './brandPaths'

// Renders a brand mark (from brandPaths) in the current text color, so it
// tracks the surrounding chip/link like any other icon on the site instead of
// pasting in each brand's official multi-color logo.
function BrandIcon({ slug, size = 14, className }) {
  const d = brandPaths[slug]
  if (!d) return null

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  )
}

export default BrandIcon
