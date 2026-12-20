import type { ReactElement } from 'react'
import { UI_TEXT } from '../constants/messages.ts'
import { FOCUS_RING_CLASSES } from '../constants/styles.ts'
import { useToggle } from '../hooks/useToggle.ts'
import type { Movie } from '../types/movie.ts'
import MovieCardBack from './MovieCardBack.tsx'
import MovieCardFront from './MovieCardFront.tsx'

interface FlippingPosterProps {
  movie: Movie
}

function FlippingPoster({ movie }: FlippingPosterProps): ReactElement {
  const [isFlipped, toggleFlipped] = useToggle(false)

  return (
    <div className="group relative aspect-2/3 w-44 shrink-0 animate-card-in perspective-distant motion-reduce:animate-none sm:w-56 lg:w-72 lg:rotate-3">
      <div
        className={`relative size-full transition-transform duration-700 transform-3d motion-reduce:transition-none ${isFlipped ? 'rotate-y-180' : ''}`}
      >
        <MovieCardFront movie={movie} />
        <MovieCardBack movie={movie} />
      </div>
      <button
        type="button"
        onClick={toggleFlipped}
        className={`absolute inset-0 cursor-pointer rounded-2xl ${FOCUS_RING_CLASSES}`}
      >
        <span className="sr-only">{isFlipped ? UI_TEXT.showPoster : UI_TEXT.showDetails}</span>
      </button>
    </div>
  )
}

export default FlippingPoster
