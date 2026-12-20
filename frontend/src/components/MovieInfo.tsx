import type { ReactElement, ReactNode, Ref } from 'react'
import { FaDice, FaShuffle } from 'react-icons/fa6'
import { UI_TEXT } from '../constants/messages.ts'
import type { MovieDrawResult } from '../types/movie.ts'
import { getReleaseYear } from '../utils/formatters.ts'
import { getGenreIcon } from '../utils/genreIcon.ts'
import Button from './Button.tsx'
import ErrorMessage from './ErrorMessage.tsx'
import ExpandableText from './ExpandableText.tsx'
import StarRating from './StarRating.tsx'
import Tag from './Tag.tsx'
import WhereToWatch from './WhereToWatch.tsx'

interface MovieInfoProps {
  result: MovieDrawResult
  titleRef: Ref<HTMLHeadingElement>
  isDrawing: boolean
  errorMessage: string | null
  streamingSummary: ReactNode
  onDraw: () => void
  onSurprise: () => void
}

function MovieInfo({
  result,
  titleRef,
  isDrawing,
  errorMessage,
  streamingSummary,
  onDraw,
  onSurprise,
}: MovieInfoProps): ReactElement {
  const { movie, category } = result

  return (
    <div className="w-full max-w-xl animate-card-in motion-reduce:animate-none">
      <Tag label={`${UI_TEXT.drawnIn} ${category.label}`} Icon={getGenreIcon(category.value)} />
      <h1
        ref={titleRef}
        tabIndex={-1}
        className="mt-4 mb-4 font-display text-4xl leading-none font-extrabold tracking-tight text-balance outline-none sm:text-6xl"
      >
        {movie.title}
      </h1>
      <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-medium">
        <span>{getReleaseYear(movie.releaseDate)}</span>
        <StarRating tmdbRating={movie.rating} />
      </div>
      {movie.details && (
        <div className="mb-5">
          <WhereToWatch details={movie.details} />
        </div>
      )}
      <ExpandableText text={movie.overview ?? UI_TEXT.missingOverview} />
      <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
        <Button
          type="button"
          variant="primary"
          Icon={FaShuffle}
          label={isDrawing ? UI_TEXT.drawingButton : UI_TEXT.drawAgainButton}
          isBusy={isDrawing}
          onClick={onDraw}
        />
        <Button
          type="button"
          variant="outline"
          Icon={FaDice}
          label={UI_TEXT.surpriseButton}
          isBusy={isDrawing}
          onClick={onSurprise}
        />
      </div>
      {streamingSummary && <div className="mt-4">{streamingSummary}</div>}
      {errorMessage && (
        <div className="mt-6">
          <ErrorMessage message={errorMessage} />
        </div>
      )}
    </div>
  )
}

export default MovieInfo
