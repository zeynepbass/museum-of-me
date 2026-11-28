import type { WallColor } from '@/types/domain'

export type WallTheme = {
  label: string
  isDark: boolean
  surface: string
  swatch: string
  numeral: string
  muted: string
}

export const wallThemes: Record<WallColor, WallTheme> = {
  ivory: {
    label: 'Fildişi',
    isDark: false,
    surface: 'bg-room-ivory text-charcoal',
    swatch: 'bg-room-ivory',
    numeral: 'text-burgundy',
    muted: 'text-ash-deep',
  },
  burgundy: {
    label: 'Bordo',
    isDark: true,
    surface: 'bg-room-burgundy text-paper',
    swatch: 'bg-room-burgundy',
    numeral: 'text-burgundy-soft',
    muted: 'text-paper/75',
  },
  verdigris: {
    label: 'Yeşil pas',
    isDark: true,
    surface: 'bg-room-verdigris text-paper',
    swatch: 'bg-room-verdigris',
    numeral: 'text-[#c3d3cf]',
    muted: 'text-paper/75',
  },
  sage: {
    label: 'Adaçayı',
    isDark: false,
    surface: 'bg-room-sage text-charcoal',
    swatch: 'bg-room-sage',
    numeral: 'text-burgundy',
    muted: 'text-wall-ink',
  },
  ochre: {
    label: 'Okra',
    isDark: false,
    surface: 'bg-room-ochre text-charcoal',
    swatch: 'bg-room-ochre',
    numeral: 'text-burgundy',
    muted: 'text-wall-ink',
  },
}
