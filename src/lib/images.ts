const BUNDLED_IMAGE = /^\/images\/([a-z0-9-]+)\.jpg$/

export function imageSrcSet(src: string): string | undefined {
  const name = BUNDLED_IMAGE.exec(src)?.[1]
  if (!name || name.startsWith('avatar-')) return undefined
  return `/images/${name}-800.jpg 800w, /images/${name}.jpg 1600w`
}

export function altFromFileName(fileName: string): string {
  return fileName.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim()
}

export function thumbnailSrc(src: string): string {
  const name = BUNDLED_IMAGE.exec(src)?.[1]
  return name && !name.startsWith('avatar-') ? `/images/${name}-800.jpg` : src
}
