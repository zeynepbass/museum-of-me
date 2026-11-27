import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { paths } from '@/app/router/paths'

type ErrorPageProps = {
  code: string
  title: string
  description: ReactNode
  onRetry?: () => void
}

export function ErrorPage({ code, title, description, onRetry }: ErrorPageProps) {
  return (
    <section className="shell grid min-h-[70vh] place-items-center py-16">
      <div className="grid max-w-md justify-items-center gap-3 rounded-panel bg-paper px-8 py-12 text-center">
        <span aria-hidden="true" className="font-display text-[88px] leading-none text-burgundy italic">
          {code}
        </span>
        <h1 className="text-xl">{title}</h1>
        <p className="mb-3 max-w-[34ch] text-sm text-ash">{description}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild variant="outline" size="sm">
            <Link to={paths.explore}>Müzeleri keşfet</Link>
          </Button>
          {onRetry ? (
            <Button variant="ghost" size="sm" onClick={onRetry}>
              Tekrar dene
            </Button>
          ) : (
            <Button asChild variant="ghost" size="sm">
              <Link to={paths.home}>Ana sayfaya dön</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
