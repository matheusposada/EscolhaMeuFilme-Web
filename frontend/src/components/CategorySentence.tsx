import { useId, type ChangeEvent, type ReactElement } from 'react'
import { FaChevronDown } from 'react-icons/fa6'
import { UI_TEXT } from '../constants/messages.ts'
import { FOCUS_RING_CLASSES } from '../constants/styles.ts'
import type { Category } from '../types/category.ts'
import GenreIcon from './GenreIcon.tsx'

interface CategorySentenceProps {
  categories: Category[]
  selectedCategory: Category | undefined
  isLoading: boolean
  onChange: (value: string) => void
}

function CategorySentence({ categories, selectedCategory, isLoading, onChange }: CategorySentenceProps): ReactElement {
  const selectId = useId()

  function handleChange(event: ChangeEvent<HTMLSelectElement>): void {
    onChange(event.target.value)
  }

  return (
    <p className="font-display text-xl leading-snug font-medium sm:text-3xl">
      <label htmlFor={selectId}>{UI_TEXT.sentencePrefix}</label>
      <span className="mt-1 flex items-center gap-3 text-accent sm:mt-2">
        <GenreIcon categoryValue={selectedCategory?.value ?? ''} className="shrink-0 text-xl sm:text-2xl" />
        <span className="relative">
          <select
            id={selectId}
            value={selectedCategory?.value ?? ''}
            onChange={handleChange}
            disabled={categories.length === 0}
            className={`field-sizing-content cursor-pointer appearance-none rounded-sm border-b-[3px] border-accent bg-transparent pr-9 pb-1 font-bold *:bg-surface *:font-sans *:text-base *:text-foreground disabled:cursor-wait ${FOCUS_RING_CLASSES}`}
          >
            {isLoading && <option value="">{UI_TEXT.loadingCategories}</option>}
            {categories.map((category) => (
              <option key={category.value} value={category.value}>
                {category.value}
              </option>
            ))}
          </select>
          <FaChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-1 -translate-y-1/2 text-lg"
          />
        </span>
      </span>
    </p>
  )
}

export default CategorySentence
