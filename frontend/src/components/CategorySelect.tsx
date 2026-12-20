import { useId, type ChangeEvent, type ReactElement } from 'react'
import { FaChevronDown } from 'react-icons/fa6'
import { UI_TEXT } from '../constants/messages.ts'
import { FOCUS_RING_CLASSES } from '../constants/styles.ts'
import type { Category } from '../types/category.ts'

interface CategorySelectProps {
  categories: Category[]
  selectedValue: string
  isLoading: boolean
  onChange: (value: string) => void
}

function CategorySelect({ categories, selectedValue, isLoading, onChange }: CategorySelectProps): ReactElement {
  const selectId = useId()

  function handleChange(event: ChangeEvent<HTMLSelectElement>): void {
    onChange(event.target.value)
  }

  return (
    <div className="flex-1">
      <label htmlFor={selectId} className="mb-2 block text-xs font-semibold tracking-wide text-muted uppercase">
        {UI_TEXT.categoryLabel}
      </label>
      <div className="relative">
        <select
          id={selectId}
          value={selectedValue}
          onChange={handleChange}
          disabled={categories.length === 0}
          className={`w-full cursor-pointer appearance-none rounded-[10px] border border-border bg-field p-3.5 pr-10 disabled:cursor-not-allowed ${FOCUS_RING_CLASSES}`}
        >
          {isLoading && <option value="">{UI_TEXT.loadingCategories}</option>}
          {categories.map((category) => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </select>
        <FaChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-xs text-muted"
        />
      </div>
    </div>
  )
}

export default CategorySelect
