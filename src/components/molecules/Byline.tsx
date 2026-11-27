import type { ReactNode } from 'react'
import { Avatar } from '@/components/atoms/Avatar'
import { cn } from '@/lib/cn'

type BylineProps = {
  name: string
  avatar: string | null
  detail?: ReactNode
  className?: string
}

export function Byline({ name, avatar, detail, className }: BylineProps) {
  return (
    <div className={cn('flex items-center gap-3 text-sm', className)}>
      <Avatar src={avatar} name={name} decorative />
      <span>
        {name}
        {detail ? <small className="block text-xs text-ash">{detail}</small> : null}
      </span>
    </div>
  )
}
