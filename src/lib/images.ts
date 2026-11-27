const BUNDLED_IMAGE = /^\/images\/([a-z0-9-]+)\.jpg$/
const LARGE_BUNDLED = new Set([
  'architecture-colonnade',
  'architecture-stairs',
  'gallery-corridor-stone',
  'gallery-hall-ivory',
  'gallery-room-burgundy',
  'gallery-room-sage',
  'memory-morning-light',
  'memory-notebook-desk',
  'travel-aegean-dusk',
  'travel-desert-dunes',
  'travel-istanbul-silhouette',
  'travel-mountains-mist',
])

export function imageSrcSet(src: string): string | undefined {
  const match = BUNDLED_IMAGE.exec(src)
  const name = match?.[1]
  if (!name || !LARGE_BUNDLED.has(name)) return undefined
  return `/images/${name}-800.jpg 800w, /images/${name}.jpg 1600w`
}
