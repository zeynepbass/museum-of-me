import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-control border border-transparent font-medium tracking-[0.01em] transition-[background-color,color,border-color] duration-(--duration-quick) ease-gallery disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-not-allowed aria-disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4',
  {
    variants: {
      variant: {
        primary: 'bg-burgundy text-paper hover:bg-burgundy-deep',
        outline: 'border-charcoal bg-transparent text-charcoal hover:bg-charcoal hover:text-paper',
        dark: 'bg-charcoal text-paper hover:bg-black',
        ghost: 'bg-transparent text-ash hover:bg-plaster hover:text-charcoal',
        light: 'bg-paper text-charcoal hover:bg-ivory',
        danger: 'bg-danger text-paper hover:bg-[#8a2b24]',
        dangerGhost: 'bg-transparent text-danger hover:bg-danger-tint',
        ghostDark: 'border-paper/18 bg-paper/8 text-paper hover:bg-paper/16',
      },
      size: {
        sm: 'h-9 px-3.5 text-xs',
        md: 'h-[46px] px-[22px] text-sm',
        lg: 'h-[54px] px-7 text-base',
        icon: 'size-10 rounded-pill p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

type ButtonProps = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }

function Button({ className, variant, size, asChild = false, type, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : 'button'

  return (
    <Comp
      data-slot="button"
      type={asChild ? undefined : (type ?? 'button')}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
export type { ButtonProps }
