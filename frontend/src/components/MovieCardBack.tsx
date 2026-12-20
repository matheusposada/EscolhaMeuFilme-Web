import type { ReactElement } from 'react'
import { UI_TEXT } from '../constants/messages.ts'
import { CARD_FACE_CLASSES } from '../constants/styles.ts'
import type { Movie } from '../types/movie.ts'
import { formatReleaseDate } from '../utils/formatters.ts'
import FlipHint from './FlipHint.tsx'
import StarRating from './StarRating.tsx'

interface MovieCardBackProps {
  movie: Movie
}

function MovieCardBack({ movie }: MovieCardBackProps): ReactElement {
  return (
    <div className={`${CARD_FACE_CLASSES} rotate-y-180 bg-surface`}>
      {movie.posterUrl && (
        <img src={movie.posterUrl} alt="" className="absolute inset-0 size-full scale-110 object-cover blur-lg" />
      )}
      <div className="relative flex size-full flex-col justify-end gap-2 bg-background/85 p-4 text-xs sm:gap-3 sm:p-6 sm:text-sm">
        <h2 className="line-clamp-2 font-display text-lg leading-tight font-bold sm:text-2xl">{movie.title}</h2>
        <p className="text-muted">
          {UI_TEXT.releaseDateLabel} {formatReleaseDate(movie.releaseDate)}
        </p>
        <StarRating tmdbRating={movie.rating} />
        <p className="line-clamp-3 leading-relaxed text-foreground/85 sm:line-clamp-6 lg:line-clamp-9">
          {movie.overview ?? UI_TEXT.missingOverview}
        </p>
        <div className="mt-1 flex justify-center">
          <FlipHint label={UI_TEXT.showPoster} />
        </div>
      </div>
    </div>
  )
}

export default MovieCardBack
