import type { ReactElement, ReactNode } from 'react'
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
  headerAction: ReactNode
  streamingSummary: ReactNode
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
  headerAction,
  streamingSummary,
  onCategoryChange,
  onDraw,
  onSurprise,
}: HomeScreenProps): ReactElement {
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden lg:justify-center">
      <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-4 px-5 py-4 sm:px-12 sm:py-6">
        <Logo />
        {headerAction}
      </header>
      <PosterWall highlights={highlights} />
      <div className="relative flex max-w-2xl flex-col gap-5 px-5 pb-6 sm:gap-8 sm:px-12 sm:pb-12 lg:py-20">
        <div>
          <h1 className="mb-2 font-display text-4xl leading-none font-extrabold tracking-tight sm:mb-3 sm:text-6xl">
            {UI_TEXT.headline}
          </h1>
          <p className="text-muted sm:text-lg">{UI_TEXT.subtitle}</p>
        </div>
        <DrawPanel
          categories={categories}
          selectedCategory={selectedCategory}
          isLoadingCategories={isLoadingCategories}
          isDrawing={isDrawing}
          streamingSummary={streamingSummary}
          onCategoryChange={onCategoryChange}
          onDraw={onDraw}
          onSurprise={onSurprise}
        />
        {errorMessage && <ErrorMessage message={errorMessage} />}
      </div>
    </section>
  )
}

export default HomeScreen
