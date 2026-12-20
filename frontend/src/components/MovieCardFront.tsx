import type { ReactElement } from 'react'
import { UI_TEXT } from '../constants/messages.ts'
import { CARD_FACE_CLASSES } from '../constants/styles.ts'
import type { Movie } from '../types/movie.ts'
import FlipHint from './FlipHint.tsx'
import MoviePoster from './MoviePoster.tsx'

interface MovieCardFrontProps {
  movie: Movie
}

function MovieCardFront({ movie }: MovieCardFrontProps): ReactElement {
  return (
    <div className={`${CARD_FACE_CLASSES} bg-surface`}>
      <MoviePoster posterUrl={movie.posterUrl} title={movie.title} />
      <div className="absolute inset-x-0 bottom-3 flex justify-center sm:bottom-4">
        <FlipHint label={UI_TEXT.showDetails} />
      </div>
    </div>
  )
}

export default MovieCardFront
