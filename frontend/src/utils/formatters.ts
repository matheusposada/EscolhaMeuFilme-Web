import { STAR_COUNT } from '../constants/rating.ts'
import { UI_TEXT } from '../constants/messages.ts'

const YEAR_LENGTH = 4
const RATING_FORMATTER = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

export function formatRating(rating: number): string {
  return RATING_FORMATTER.format(rating)
}

export function buildRatingLabel(formattedRating: string): string {
  return `${UI_TEXT.ratingLabel} ${formattedRating} ${UI_TEXT.ratingLabelConnector} ${STAR_COUNT}`
}

export function getReleaseYear(releaseDate: string | null): string {
  return releaseDate?.slice(0, YEAR_LENGTH) ?? UI_TEXT.unknownYear
}

// Uma data "AAAA-MM-DD" é lida como meia-noite em UTC; sem timeZone UTC, no Brasil ela apareceria como o dia anterior.
const RELEASE_DATE_FORMATTER = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeZone: 'UTC' })

export function formatReleaseDate(releaseDate: string | null): string {
  const date = releaseDate ? new Date(releaseDate) : null
  if (!date || Number.isNaN(date.getTime())) {
    return UI_TEXT.unknownReleaseDate
  }
  return RELEASE_DATE_FORMATTER.format(date)
}
