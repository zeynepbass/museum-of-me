import { CircleAlert, CircleCheck, Info } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

const TONES = {
  success: { classes: 'bg-success-tint text-[#24452f]', icon: CircleCheck, role: 'status' },
  error: { classes: 'bg-danger-tint text-[#6d221c]', icon: CircleAlert, role: 'alert' },
  info: { classes: 'bg-plaster text-charcoal', icon: Info, role: 'note' },
} as const

type AlertProps = {
  tone: keyof typeof TONES
  title: string
  children?: ReactNode
  className?: string
}

export function Alert({ tone, title, children, className }: AlertProps) {
  const { classes, icon: Icon, role } = TONES[tone]
  return (
    <div role={role} className={cn('flex gap-3 rounded-control px-4 py-3.5 text-sm', classes, className)}>
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <div>
        <b className="font-medium">{title}</b>
        {children ? <div className="mt-0.5">{children}</div> : null}
      </div>
    </div>
  )
}
