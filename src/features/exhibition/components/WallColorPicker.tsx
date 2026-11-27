import { Check } from 'lucide-react'
import { cn } from '@/lib/cn'
import { wallThemes } from '@/lib/wallColors'
import { WALL_COLORS, type WallColor } from '@/types/domain'

type WallColorPickerProps = {
  value: WallColor
  onChange: (value: WallColor) => void
}

export function WallColorPicker({ value, onChange }: WallColorPickerProps) {
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className="mb-1.5 text-sm font-medium">Duvar rengi</legend>
      <div className="flex flex-wrap gap-2">
        {WALL_COLORS.map((color) => {
          const theme = wallThemes[color]
          const selected = color === value
          return (
            <label
              key={color}
              className={cn(
                'flex cursor-pointer items-center gap-2 rounded-pill border py-1.5 pr-3 pl-1.5 text-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-burgundy',
                selected ? 'border-charcoal bg-paper' : 'border-stone hover:border-taupe',
              )}
            >
              <input
                type="radio"
                name="wallColor"
                value={color}
                checked={selected}
                onChange={() => onChange(color)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  'flex size-6 items-center justify-center rounded-full shadow-inset',
                  theme.swatch,
                  theme.isDark ? 'text-paper' : 'text-charcoal',
                )}
              >
                {selected ? <Check className="size-3.5" /> : null}
              </span>
              {theme.label}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
