import type { FormEvent, ReactElement, ReactNode } from 'react'
import { FaDice, FaShuffle } from 'react-icons/fa6'
import { UI_TEXT } from '../constants/messages.ts'
import type { Category } from '../types/category.ts'
import Button from './Button.tsx'
import CategorySentence from './CategorySentence.tsx'

interface DrawPanelProps {
  categories: Category[]
  selectedCategory: Category | undefined
  isLoadingCategories: boolean
  isDrawing: boolean
  streamingSummary: ReactNode
  onCategoryChange: (value: string) => void
  onDraw: () => void
  onSurprise: () => void
}

function DrawPanel({
  categories,
  selectedCategory,
  isLoadingCategories,
  isDrawing,
  streamingSummary,
  onCategoryChange,
  onDraw,
  onSurprise,
}: DrawPanelProps): ReactElement {
  const hasCategories = categories.length > 0

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    onDraw()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 sm:gap-8">
      <CategorySentence
        categories={categories}
        selectedCategory={selectedCategory}
        isLoading={isLoadingCategories}
        onChange={onCategoryChange}
      />
      <div className="flex flex-wrap gap-2 sm:gap-3">
        <Button
          type="submit"
          variant="primary"
          Icon={FaShuffle}
          label={isDrawing ? UI_TEXT.drawingButton : UI_TEXT.drawButton}
          isBusy={isDrawing}
          isDisabled={!hasCategories}
        />
        <Button
          type="button"
          variant="outline"
          Icon={FaDice}
          label={UI_TEXT.surpriseButton}
          isBusy={isDrawing}
          isDisabled={!hasCategories}
          onClick={onSurprise}
        />
      </div>
      {streamingSummary && <div className="-mt-1 sm:-mt-4">{streamingSummary}</div>}
    </form>
  )
}

export default DrawPanel
