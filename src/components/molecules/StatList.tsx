import { cn } from '@/lib/cn'

export type Stat = {
  label: string
  value: string
}

type StatListProps = {
  stats: Stat[]
  align?: 'start' | 'end'
  size?: 'md' | 'lg'
  className?: string
  tone?: 'default' | 'inverse'
  labelClassName?: string
}

export function StatList({ stats, align = 'start', size = 'md', className, tone = 'default', labelClassName }: StatListProps) {
  return (
    <dl className={cn('m-0 flex gap-6', className)}>
      {stats.map((stat) => (
        <div key={stat.label} className={align === 'end' ? 'text-right' : undefined}>
          <dt className={cn('text-xs', tone === 'inverse' ? 'text-paper/60' : 'text-ash', labelClassName)}>{stat.label}</dt>
          <dd className={cn('m-0 font-display leading-[1.1]', size === 'lg' ? 'text-xl' : 'text-lg')}>
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
