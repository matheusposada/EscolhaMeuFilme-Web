import type { ReactElement } from 'react'
import type { Movie } from '../types/movie.ts'

interface MovieBackdropProps {
  movie: Movie
}

function MovieBackdrop({ movie }: MovieBackdropProps): ReactElement {
  const imageUrl = movie.backdropUrl ?? movie.posterUrl
  const isPosterFallback = movie.backdropUrl === null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[45svh] overflow-hidden lg:h-full"
    >
      {imageUrl && (
        <img
          key={imageUrl}
          src={imageUrl}
          alt=""
          className={`size-full animate-fade-in object-cover brightness-70 motion-reduce:animate-none ${isPosterFallback ? 'scale-110 blur-xl' : ''}`}
        />
      )}
      <div className="absolute inset-0 bg-backdrop-fade-bottom lg:hidden" />
      <div className="absolute inset-0 hidden bg-backdrop-fade-side lg:block" />
    </div>
  )
}

export default MovieBackdrop
