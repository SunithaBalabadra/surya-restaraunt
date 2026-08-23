// Lightweight inline SVG placeholder — used whenever a remote food photo
// fails to load, so the layout never shows a browser "broken image" icon.
// Encoded as a data URI so it needs no network request and can never break.
export const FALLBACK_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
      <rect width="600" height="450" fill="#f2e8d8"/>
      <g fill="none" stroke="#cf8f2f" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
        <path d="M190 140v90M190 140c0-16 12-30 12-46s-6-26-6-26M190 140c0-16-12-30-12-46s6-26 6-26" />
        <path d="M190 230v100" />
        <path d="M400 140c-22 0-40 24-40 60s18 60 40 60" />
        <path d="M400 140v160" />
      </g>
      <text x="300" y="330" font-family="Georgia, serif" font-size="22" fill="#a8845a" text-anchor="middle">
        SURYA Multicuisine
      </text>
    </svg>
  `)

// Attach to an <img onError={...}> to swap a broken src for the placeholder,
// guarding against infinite loop if the placeholder itself somehow errors.
export function handleImageError(event) {
  if (event.target.src !== FALLBACK_IMAGE) {
    event.target.onerror = null
    event.target.src = FALLBACK_IMAGE
  }
}
