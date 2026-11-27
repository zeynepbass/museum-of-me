const LOCALE = 'tr-TR'

const monthYearFormatter = new Intl.DateTimeFormat(LOCALE, { month: 'long', year: 'numeric' })
const numberFormatter = new Intl.NumberFormat(LOCALE)
const relativeFormatter = new Intl.RelativeTimeFormat(LOCALE, { numeric: 'auto' })

function capitalize(value: string): string {
  return value.charAt(0).toLocaleUpperCase(LOCALE) + value.slice(1)
}

export function formatMonthYear(isoDate: string): string {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return ''
  return capitalize(monthYearFormatter.format(date))
}

export function formatYear(isoDate: string): string {
  const date = new Date(isoDate)
  return Number.isNaN(date.getTime()) ? '' : String(date.getFullYear())
}

export function formatNumber(value: number): string {
  return numberFormatter.format(value)
}

const RELATIVE_STEPS: ReadonlyArray<[Intl.RelativeTimeFormatUnit, number]> = [
  ['year', 365 * 24 * 60 * 60],
  ['month', 30 * 24 * 60 * 60],
  ['week', 7 * 24 * 60 * 60],
  ['day', 24 * 60 * 60],
  ['hour', 60 * 60],
  ['minute', 60],
]

export function formatRelative(isoDate: string, now: Date = new Date()): string {
  const seconds = Math.round((new Date(isoDate).getTime() - now.getTime()) / 1000)
  for (const [unit, size] of RELATIVE_STEPS) {
    if (Math.abs(seconds) >= size) {
      return relativeFormatter.format(Math.round(seconds / size), unit)
    }
  }
  return 'az önce'
}

export function formatPeriod(isoDates: readonly string[]): string {
  const years = isoDates
    .map((value) => new Date(value).getFullYear())
    .filter((year) => !Number.isNaN(year))
  if (years.length === 0) return '—'
  const min = Math.min(...years)
  const max = Math.max(...years)
  return min === max ? String(min) : `${min} – ${max}`
}

export function toMonthInputValue(isoDate: string): string {
  return isoDate.slice(0, 7)
}

export function fromMonthInputValue(value: string): string {
  return `${value}-01`
}

export function currentMonthInputValue(): string {
  return new Date().toISOString().slice(0, 7)
}
