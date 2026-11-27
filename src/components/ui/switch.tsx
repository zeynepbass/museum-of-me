import { Switch as SwitchPrimitive } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

function Switch({ className, ...props }: ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        'inline-flex h-6 w-[42px] shrink-0 items-center rounded-pill bg-stone p-[3px] transition-colors duration-(--duration-quick) disabled:cursor-not-allowed disabled:opacity-40 data-[state=checked]:bg-success',
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="block size-[18px] rounded-full bg-paper shadow-[0_1px_2px_rgba(0,0,0,.2)] transition-transform duration-(--duration-quick) data-[state=checked]:translate-x-[18px]" />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
