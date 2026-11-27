import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export const controlClasses =
  'w-full rounded-control border border-stone bg-paper text-sm text-charcoal transition-[border-color,box-shadow] duration-(--duration-quick) placeholder:text-taupe focus:border-charcoal focus:shadow-halo focus:outline-none disabled:cursor-not-allowed disabled:opacity-55 aria-invalid:border-danger aria-invalid:bg-[#fffaf9]'

type InputProps = ComponentProps<'input'> & {
  icon?: ReactNode
}

export function Input({ className, icon, ...props }: InputProps) {
  if (!icon) {
    return <input className={cn(controlClasses, 'h-[46px] px-3.5', className)} {...props} />
  }

  return (
    <div className="relative">
      <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ash [&_svg]:size-5">
        {icon}
      </span>
      <input className={cn(controlClasses, 'h-[46px] pr-3.5 pl-11', className)} {...props} />
    </div>
  )
}
