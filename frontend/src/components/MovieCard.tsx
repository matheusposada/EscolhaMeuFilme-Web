import type { ReactElement } from 'react'
import { UI_TEXT } from '../constants/messages.ts'
import type { Category } from '../types/category.ts'
import type { Movie } from '../types/movie.ts'
import { getReleaseYear } from '../utils/formatters.ts'
import { getGenreIcon } from '../utils/genreIcon.ts'
import MoviePoster from './MoviePoster.tsx'
import StarRating from './StarRating.tsx'
import Tag from './Tag.tsx'

interface MovieCardProps {
  movie: Movie
  category: Category
}

function MovieCard({ movie, category }: MovieCardProps): ReactElement {
  return (
    <article className="group relative mx-auto aspect-2/3 w-full max-w-81 animate-card-in overflow-hidden rounded-2xl bg-surface shadow-2xl shadow-black/50 motion-reduce:animate-none">
      <MoviePoster posterUrl={movie.posterUrl} title={movie.title} />
      <div className="absolute inset-x-0 bottom-0 animate-panel-in bg-black/70 px-6 pt-6 pb-7 text-white backdrop-blur-lg backdrop-saturate-150 motion-reduce:animate-none">
        <h2 className="mb-1 line-clamp-2 font-display text-2xl leading-tight font-extrabold">{movie.title}</h2>
        <p className="mb-3 text-white/80">{getReleaseYear(movie.releaseDate)}</p>
        <StarRating tmdbRating={movie.rating} />
        <div className="mb-3.5">
          <Tag label={category.label} Icon={getGenreIcon(category.value)} />
        </div>
        <p className="line-clamp-4 text-sm leading-relaxed text-white/80">{movie.overview ?? UI_TEXT.missingOverview}</p>
      </div>
    </article>
  )
}

export default MovieCard
