import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type StateCardProps = {
  title: string
  description: ReactNode
  visual?: ReactNode
  actions?: ReactNode
  className?: string
  role?: 'status' | 'alert'
}

export function StateCard({ title, description, visual, actions, className, role }: StateCardProps) {
  return (
    <div
      role={role}
      className={cn(
        'grid content-center justify-items-center gap-3 rounded-panel bg-paper p-8 text-center',
        className,
      )}
    >
      {visual}
      <h3 className="text-xl">{title}</h3>
      <p className="mb-3 max-w-[34ch] text-sm text-ash">{description}</p>
      {actions ? <div className="flex flex-wrap justify-center gap-3">{actions}</div> : null}
    </div>
  )
}

export function EmptyWall() {
  return (
    <div aria-hidden="true" className="mb-3 flex h-[110px] w-full items-center justify-around bg-plaster">
      <span className="h-[76px] w-16 border-[1.5px] border-dashed border-taupe" />
      <span className="h-[76px] w-16 border-[1.5px] border-dashed border-taupe" />
      <span className="h-[76px] w-16 border-[1.5px] border-dashed border-taupe" />
    </div>
  )
}
