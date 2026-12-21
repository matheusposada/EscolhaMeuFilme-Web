import type { ReactElement } from 'react'
import { FOCUS_RING_CLASSES } from '../constants/styles.ts'
import type { Category } from '../types/category.ts'
import GenreIcon from './GenreIcon.tsx'

interface GenreTileProps {
  category: Category
  isSelected: boolean
  onSelect: (category: Category) => void
}

function GenreTile({ category, isSelected, onSelect }: GenreTileProps): ReactElement {
  function handleClick(): void {
    onSelect(category)
  }

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={handleClick}
      className={`flex h-23 w-28 cursor-pointer flex-col justify-between rounded-2xl border p-3 text-left text-sm font-semibold transition-colors ${FOCUS_RING_CLASSES} ${
        isSelected
          ? 'border-accent bg-accent text-accent-ink'
          : 'border-foreground/10 bg-foreground/5 text-foreground hover:bg-foreground/10'
      }`}
    >
      <GenreIcon categoryValue={category.value} className={`text-xl ${isSelected ? '' : 'text-muted'}`} />
      {category.label}
    </button>
  )
}

export default GenreTile
