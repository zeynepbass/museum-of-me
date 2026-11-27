import type { ReactNode } from 'react'
import { Skeleton } from '@/components/atoms/Skeleton'
import { cn } from '@/lib/cn'
import type { MuseumSummary } from '@/types/domain'
import { MuseumCard } from './MuseumCard'

type MuseumGridProps = {
  id: string
  title: string
  aside?: ReactNode
  museums: MuseumSummary[] | undefined
  isPending: boolean
  scroller?: boolean
}

export function MuseumGrid({ id, title, aside, museums, isPending, scroller = false }: MuseumGridProps) {
  return (
    <section aria-labelledby={id} className="py-12">
      <div className="shell">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2 id={id} className="text-2xl">
            {title}
          </h2>
          {aside ? <span className="text-xs text-ash">{aside}</span> : null}
        </div>
        <ul
          aria-busy={isPending}
          className={cn(
            'grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-6 lg:grid-cols-4',
            scroller &&
              'max-sm:-mr-5 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:gap-4 max-sm:overflow-x-auto max-sm:pr-5',
          )}
        >
          {isPending
            ? [0, 1, 2, 3].map((index) => (
                <li key={index} className={cn(scroller && 'max-sm:w-[70%] max-sm:shrink-0')}>
                  <Skeleton className="aspect-[4/3]" />
                  <Skeleton className="mt-4 h-5 w-2/3" />
                </li>
              ))
            : (museums ?? []).map((museum) => (
                <li key={museum.id} className={cn(scroller && 'max-sm:w-[70%] max-sm:shrink-0 max-sm:snap-start')}>
                  <MuseumCard museum={museum} />
                </li>
              ))}
        </ul>
      </div>
    </section>
  )
}
