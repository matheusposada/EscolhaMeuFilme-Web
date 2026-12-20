import type { ReactElement } from 'react'
import { UI_TEXT } from '../constants/messages.ts'
import type { Category } from '../types/category.ts'
import type { Highlight } from '../types/highlight.ts'
import DrawPanel from './DrawPanel.tsx'
import ErrorMessage from './ErrorMessage.tsx'
import Logo from './Logo.tsx'
import PosterWall from './PosterWall.tsx'

interface HomeScreenProps {
  categories: Category[]
  selectedCategory: Category | undefined
  highlights: Highlight[]
  isLoadingCategories: boolean
  isDrawing: boolean
  errorMessage: string | null
  onCategoryChange: (value: string) => void
  onDraw: () => void
  onSurprise: () => void
}

function HomeScreen({
  categories,
  selectedCategory,
  highlights,
  isLoadingCategories,
  isDrawing,
  errorMessage,
  onCategoryChange,
  onDraw,
  onSurprise,
}: HomeScreenProps): ReactElement {
  return (
    <section className="relative isolate min-h-svh overflow-hidden">
      <PosterWall highlights={highlights} />
      <div className="relative flex min-h-svh flex-col px-5 sm:px-12">
        <header className="py-6">
          <Logo />
        </header>
        <div className="flex max-w-2xl flex-1 flex-col justify-end gap-8 pt-[30svh] pb-12 lg:justify-center lg:pt-0">
          <div>
            <h1 className="mb-3 font-display text-5xl leading-none font-extrabold tracking-tight sm:text-6xl">
              {UI_TEXT.headline}
            </h1>
            <p className="text-lg text-muted">{UI_TEXT.subtitle}</p>
          </div>
          <DrawPanel
            categories={categories}
            selectedCategory={selectedCategory}
            isLoadingCategories={isLoadingCategories}
            isDrawing={isDrawing}
            onCategoryChange={onCategoryChange}
            onDraw={onDraw}
            onSurprise={onSurprise}
          />
          {errorMessage && <ErrorMessage message={errorMessage} />}
        </div>
      </div>
    </section>
  )
}

export default HomeScreen
