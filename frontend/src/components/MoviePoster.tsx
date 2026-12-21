import type { ReactElement } from 'react'
import { FaFilm } from 'react-icons/fa6'
import { UI_TEXT } from '../constants/messages.ts'

interface MoviePosterProps {
  posterUrl: string | null
  title: string
}

function MoviePoster({ posterUrl, title }: MoviePosterProps): ReactElement {
  if (!posterUrl) {
    return (
      <div aria-hidden="true" className="flex size-full items-center justify-center bg-surface text-muted">
        <FaFilm className="size-16" />
      </div>
    )
  }

  return (
    <img
      src={posterUrl}
      alt={`${UI_TEXT.posterAlt} ${title}`}
      className="size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-110"
    />
  )
}

export default MoviePoster
