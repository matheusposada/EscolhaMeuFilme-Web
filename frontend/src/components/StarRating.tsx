import type { ReactElement } from 'react'
import { STAR_COUNT, STAR_ICONS } from '../constants/rating.ts'
import { buildRatingLabel, formatRating } from '../utils/formatters.ts'
import { getStarKinds, toStarRating } from '../utils/starRating.ts'

interface StarRatingProps {
  tmdbRating: number
}

function StarRating({ tmdbRating }: StarRatingProps): ReactElement {
  const starRating = toStarRating(tmdbRating)
  const formattedRating = formatRating(starRating)

  return (
    <p className="mb-4 flex items-center gap-1">
      <span aria-hidden="true" className="flex items-center gap-1 text-accent">
        {getStarKinds(starRating).map((starKind, starIndex) => {
          const StarIcon = STAR_ICONS[starKind]
          return <StarIcon key={starIndex} />
        })}
      </span>
      <span aria-hidden="true" className="ml-1">
        {formattedRating}/{STAR_COUNT}
      </span>
      <span className="sr-only">{buildRatingLabel(formattedRating)}</span>
    </p>
  )
}

export default StarRating
