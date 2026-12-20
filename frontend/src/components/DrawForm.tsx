import type { FormEvent, ReactElement } from 'react'
import type { Category } from '../types/category.ts'
import CategorySelect from './CategorySelect.tsx'
import DrawButton from './DrawButton.tsx'

interface DrawFormProps {
  categories: Category[]
  selectedValue: string
  isLoadingCategories: boolean
  isDrawing: boolean
  onCategoryChange: (value: string) => void
  onSubmit: () => void
}

function DrawForm({
  categories,
  selectedValue,
  isLoadingCategories,
  isDrawing,
  onCategoryChange,
  onSubmit,
}: DrawFormProps): ReactElement {
  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    if (isDrawing) {
      return
    }
    onSubmit()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-end"
    >
      <CategorySelect
        categories={categories}
        selectedValue={selectedValue}
        isLoading={isLoadingCategories}
        onChange={onCategoryChange}
      />
      <DrawButton isLoading={isDrawing} isDisabled={categories.length === 0} />
    </form>
  )
}

export default DrawForm
