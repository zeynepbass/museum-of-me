export function moveItem<T>(items: readonly T[], fromIndex: number, toIndex: number): T[] {
  if (fromIndex === toIndex) return [...items]
  if (fromIndex < 0 || fromIndex >= items.length) return [...items]
  const target = Math.max(0, Math.min(toIndex, items.length - 1))
  const next = [...items]
  const [moved] = next.splice(fromIndex, 1)
  if (moved === undefined) return [...items]
  next.splice(target, 0, moved)
  return next
}

export function withPositions<T extends { position: number }>(items: readonly T[]): T[] {
  return items.map((item, index) => ({ ...item, position: index }))
}

export function byPosition<T extends { position: number }>(a: T, b: T): number {
  return a.position - b.position
}
