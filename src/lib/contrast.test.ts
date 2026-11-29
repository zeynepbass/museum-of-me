/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { wallThemes } from './wallColors'
import { WALL_COLORS } from '@/types/domain'

const css = readFileSync(`${process.cwd()}/src/index.css`, 'utf8')

function token(name: string): string {
  const match = new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`, 'i').exec(css)
  if (!match?.[1]) throw new Error(`Renk değişkeni eksik: ${name}`)
  return match[1]
}

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((index) => Number.parseInt(hex.slice(index, index + 2), 16) / 255)
  const [r = 0, g = 0, b = 0] = channels.map((value) => (value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]
  return (light + 0.05) / (dark + 0.05)
}

describe('renk kontrastı', () => {
  it.each(WALL_COLORS.filter((color) => !wallThemes[color].isDark))(
    '%s duvarındaki ikincil metin WCAG AA ölçütünü karşılar',
    (color) => {
      const ink = /text-([a-z-]+)/.exec(wallThemes[color].muted)?.[1] ?? ''
      expect(contrast(token(ink), token(`room-${color}`))).toBeGreaterThanOrEqual(4.5)
    },
  )

  it('gövde ve ikincil metni sayfa yüzeylerinde okunur tutar', () => {
    expect(contrast(token('charcoal'), token('ivory'))).toBeGreaterThanOrEqual(4.5)
    expect(contrast(token('ash'), token('ivory'))).toBeGreaterThanOrEqual(4.5)
    expect(contrast(token('brass-ink'), token('ivory'))).toBeGreaterThanOrEqual(4.5)
    expect(contrast(token('paper'), token('burgundy'))).toBeGreaterThanOrEqual(4.5)
  })
})
