export function splitIntoColumns<T>(items: readonly T[], columnCount: number): T[][] {
  return Array.from({ length: columnCount }, (_, columnIndex) =>
    items.filter((_, itemIndex) => itemIndex % columnCount === columnIndex),
  )
}
