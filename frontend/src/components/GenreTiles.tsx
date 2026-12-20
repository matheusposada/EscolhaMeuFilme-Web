import { useId, type ReactElement } from 'react'
import { UI_TEXT } from '../constants/messages.ts'
import { useCenterSelectedItem } from '../hooks/useCenterSelectedItem.ts'
import type { Category } from '../types/category.ts'
import GenreTile from './GenreTile.tsx'

interface GenreTilesProps {
  categories: Category[]
  selectedCategory: Category | undefined
  onSelect: (category: Category) => void
}

function GenreTiles({ categories, selectedCategory, onSelect }: GenreTilesProps): ReactElement {
  const titleId = useId()
  const listRef = useCenterSelectedItem<HTMLUListElement>(selectedCategory?.value)

  return (
    <section aria-labelledby={titleId} className="pb-8">
      <h2 id={titleId} className="mb-3 px-5 font-display text-lg font-bold sm:px-12">
        {UI_TEXT.otherGenresTitle}
      </h2>
      <ul
        ref={listRef}
        className="relative flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 py-1 sm:scroll-px-12 sm:px-12"
      >
        {categories.map((category) => (
          <li key={category.value} className="shrink-0 snap-start">
            <GenreTile
              category={category}
              isSelected={category.value === selectedCategory?.value}
              onSelect={onSelect}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default GenreTiles
