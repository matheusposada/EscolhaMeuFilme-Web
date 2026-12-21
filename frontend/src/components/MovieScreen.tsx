import type { ReactElement, ReactNode } from 'react'
import { UI_TEXT } from '../constants/messages.ts'
import { useFocusOnMount } from '../hooks/useFocusOnMount.ts'
import type { Category } from '../types/category.ts'
import type { MovieDrawResult } from '../types/movie.ts'
import FlippingPoster from './FlippingPoster.tsx'
import GenreTiles from './GenreTiles.tsx'
import Logo from './Logo.tsx'
import MovieBackdrop from './MovieBackdrop.tsx'
import MovieInfo from './MovieInfo.tsx'

interface MovieScreenProps {
  result: MovieDrawResult
  categories: Category[]
  selectedCategory: Category | undefined
  isDrawing: boolean
  errorMessage: string | null
  headerAction: ReactNode
  streamingSummary: ReactNode
  onDraw: () => void
  onSurprise: () => void
  onCategorySelect: (category: Category) => void
}

function MovieScreen({
  result,
  categories,
  selectedCategory,
  isDrawing,
  errorMessage,
  headerAction,
  streamingSummary,
  onDraw,
  onSurprise,
  onCategorySelect,
}: MovieScreenProps): ReactElement {
  // A primeira tela some junto com o botão que tinha o foco; o título recebe o foco para o teclado não voltar ao início da página.
  const titleRef = useFocusOnMount<HTMLHeadingElement>()
  const movieKey = result.movie.posterUrl ?? result.movie.title

  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden">
      <MovieBackdrop movie={result.movie} />
      <header className="flex items-center justify-between gap-4 px-5 py-4 sm:px-12 sm:py-6">
        <Logo />
        {headerAction}
      </header>
      <div
        key={movieKey}
        className="flex flex-1 flex-col items-center gap-6 px-5 pb-10 sm:gap-8 sm:px-12 lg:flex-row lg:justify-between lg:gap-14"
      >
        <MovieInfo
          result={result}
          titleRef={titleRef}
          isDrawing={isDrawing}
          errorMessage={errorMessage}
          streamingSummary={streamingSummary}
          onDraw={onDraw}
          onSurprise={onSurprise}
        />
        <div className="order-first lg:order-none lg:mr-[4vw]">
          <FlippingPoster movie={result.movie} />
        </div>
      </div>
      <GenreTiles categories={categories} selectedCategory={selectedCategory} onSelect={onCategorySelect} />
      <p aria-live="polite" className="sr-only">
        {UI_TEXT.drawnAnnouncement} {result.movie.title}
      </p>
    </section>
  )
}

export default MovieScreen
