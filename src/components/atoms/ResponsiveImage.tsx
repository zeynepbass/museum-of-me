import type { ComponentProps } from 'react'
import { imageSrcSet } from '@/lib/images'

type ResponsiveImageProps = Omit<ComponentProps<'img'>, 'src' | 'alt'> & {
  src: string
  alt: string
  priority?: boolean
}

export function ResponsiveImage({ src, alt, priority = false, sizes, ...props }: ResponsiveImageProps) {
  const srcSet = imageSrcSet(src)
  return (
    <img
      src={src}
      alt={alt}
      srcSet={srcSet}
      sizes={srcSet ? (sizes ?? '100vw') : undefined}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      {...props}
    />
  )
}
