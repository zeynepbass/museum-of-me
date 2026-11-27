import { cn } from '@/lib/cn'
import { toRoman } from '@/utils/roman'

type RoomNumeralProps = {
  position: number
  prefix?: string
  className?: string
}

export function RoomNumeral({ position, prefix, className }: RoomNumeralProps) {
  const numeral = toRoman(position)
  return (
    <span className={cn('font-display text-md text-burgundy italic', className)}>
      {prefix ? `${prefix} ${numeral}` : numeral}
    </span>
  )
}
