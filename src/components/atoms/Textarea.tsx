import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'
import { controlClasses } from './Input'

export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea
      className={cn(controlClasses, 'min-h-[110px] resize-y px-3.5 py-3 leading-[1.55]', className)}
      {...props}
    />
  )
}
