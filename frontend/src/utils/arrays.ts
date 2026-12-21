export function toggleItem<T>(items: readonly T[], item: T): T[] {
  return items.includes(item) ? items.filter((current) => current !== item) : [...items, item]
}

export function appendRecent<T>(items: readonly T[], item: T, maxSize: number): T[] {
  const withoutItem = items.filter((current) => current !== item)
  return [...withoutItem, item].slice(-maxSize)
}
