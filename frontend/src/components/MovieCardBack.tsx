import type { ReactElement } from 'react'
import { UI_TEXT } from '../constants/messages.ts'
import { CARD_FACE_CLASSES } from '../constants/styles.ts'
import type { Movie } from '../types/movie.ts'
import { formatNameList, formatRuntime } from '../utils/formatters.ts'
import CastMemberItem from './CastMemberItem.tsx'
import FlipHint from './FlipHint.tsx'

interface MovieCardBackProps {
  movie: Movie
}

function MovieCardBack({ movie }: MovieCardBackProps): ReactElement {
  const cast = movie.details?.cast ?? []
  const directors = movie.details?.directors ?? []
  const runtimeMinutes = movie.details?.runtimeMinutes ?? null

  return (
    <div className={`${CARD_FACE_CLASSES} rotate-y-180 bg-surface`}>
      {movie.posterUrl && (
        <img src={movie.posterUrl} alt="" className="absolute inset-0 size-full scale-110 object-cover blur-lg" />
      )}
      <div className="relative flex size-full flex-col gap-3 bg-background/85 p-3 sm:p-5">
        <h2 className="font-display text-sm font-bold sm:text-lg">{UI_TEXT.castTitle}</h2>
        {cast.length > 0 ? (
          <ul className="grid grid-cols-3 gap-x-2 gap-y-3">
            {cast.map((member, index) => (
              <CastMemberItem key={`${member.name}-${index}`} member={member} />
            ))}
          </ul>
        ) : (
          <p className="text-xs text-muted sm:text-sm">{UI_TEXT.missingCast}</p>
        )}
        <dl className="mt-auto flex flex-col gap-0.5 text-[11px] sm:text-sm">
          {directors.length > 0 && (
            <div className="flex gap-1">
              <dt className="shrink-0 text-muted">{UI_TEXT.directorsLabel}</dt>
              <dd className="truncate">{formatNameList(directors)}</dd>
            </div>
          )}
          {runtimeMinutes !== null && (
            <div className="flex gap-1">
              <dt className="text-muted">{UI_TEXT.runtimeLabel}</dt>
              <dd>{formatRuntime(runtimeMinutes)}</dd>
            </div>
          )}
        </dl>
        <div className="flex justify-center">
          <FlipHint label={UI_TEXT.showPoster} />
        </div>
      </div>
    </div>
  )
}

export default MovieCardBack
