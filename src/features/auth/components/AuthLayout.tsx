import type { ReactNode } from 'react'
import { SkipLink } from '@/components/atoms/SkipLink'
import { Wordmark } from '@/components/atoms/Wordmark'
import { ResponsiveImage } from '@/components/atoms/ResponsiveImage'
import { Placard } from '@/components/molecules/Artwork'

type AuthLayoutProps = {
  placardTitle: string
  placardMeta: string
  title: string
  description: ReactNode
  children: ReactNode
  footer?: ReactNode
}

export function AuthLayout({ placardTitle, placardMeta, title, description, children, footer }: AuthLayoutProps) {
  return (
    <div className="grid min-h-dvh bg-ivory lg:grid-cols-2">
      <SkipLink />
      <aside className="relative h-[200px] overflow-hidden sm:h-[360px] lg:h-auto">
        <ResponsiveImage
          src="/images/gallery-hall-ivory.jpg"
          alt="Aydınlık bir galeri salonu"
          priority
          sizes="(min-width: 1025px) 50vw, 100vw"
          className="absolute inset-0 size-full object-cover object-[30%_50%]"
        />
        <Wordmark className="absolute top-8 left-8 text-[1.6rem] max-sm:hidden" />
        <Placard title={placardTitle} meta={placardMeta} className="absolute bottom-12 left-8 max-sm:hidden" />
      </aside>
      <main id="main" className="flex flex-col justify-center px-5 pt-8 pb-12 sm:px-[clamp(32px,8vw,128px)] sm:py-16">
        <Wordmark className="mb-8 sm:hidden" />
        <h1 className="text-2xl sm:text-4xl">{title}</h1>
        <div className="mt-2 max-w-[420px] text-ash">{description}</div>
        <div className="mt-8 max-w-[420px]">{children}</div>
        {footer ? <div className="mt-8 max-w-[420px] text-sm text-ash">{footer}</div> : null}
      </main>
    </div>
  )
}
