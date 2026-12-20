import { STAR_COUNT, type StarKind } from '../constants/rating.ts'

const MAX_TMDB_RATING = 10
const HALF_STEPS_PER_STAR = 2
const FULL_STAR_THRESHOLD = 1
const HALF_STAR_THRESHOLD = 0.5

export function toStarRating(tmdbRating: number): number {
  return (tmdbRating / MAX_TMDB_RATING) * STAR_COUNT
}

function roundToHalf(value: number): number {
  return Math.round(value * HALF_STEPS_PER_STAR) / HALF_STEPS_PER_STAR
}

function getStarKind(roundedRating: number, starIndex: number): StarKind {
  const remainingRating = roundedRating - starIndex
  if (remainingRating >= FULL_STAR_THRESHOLD) {
    return 'full'
  }
  if (remainingRating >= HALF_STAR_THRESHOLD) {
    return 'half'
  }
  return 'empty'
}

export function getStarKinds(starRating: number): StarKind[] {
  const roundedRating = roundToHalf(starRating)
  return Array.from({ length: STAR_COUNT }, (_, starIndex) => getStarKind(roundedRating, starIndex))
}
