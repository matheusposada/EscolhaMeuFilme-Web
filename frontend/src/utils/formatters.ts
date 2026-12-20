import { STAR_COUNT } from '../constants/rating.ts'
import { UI_TEXT } from '../constants/messages.ts'
import type { StreamingService } from '../types/streaming.ts'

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

const MINUTES_PER_HOUR = 60
const NAME_LIST_FORMATTER = new Intl.ListFormat('pt-BR', { type: 'conjunction' })

export function formatRuntime(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / MINUTES_PER_HOUR)
  const minutes = totalMinutes % MINUTES_PER_HOUR
  if (hours === 0) {
    return `${minutes}min`
  }
  return minutes === 0 ? `${hours}h` : `${hours}h ${minutes}min`
}

export function formatNameList(names: string[]): string {
  return NAME_LIST_FORMATTER.format(names)
}

export function buildStreamingFilterLabel(selectedCount: number): string {
  if (selectedCount === 0) {
    return UI_TEXT.streamingFilterTitle
  }
  const selectedWord = selectedCount === 1 ? UI_TEXT.streamingSelectedSingular : UI_TEXT.streamingSelectedPlural
  return `${UI_TEXT.streamingFilterTitle} (${selectedCount} ${selectedWord})`
}

const MAX_NAMED_STREAMINGS = 3

export function buildStreamingSummary(selectedServices: StreamingService[]): string {
  if (selectedServices.length === 0) {
    return UI_TEXT.allStreamings
  }
  if (selectedServices.length > MAX_NAMED_STREAMINGS) {
    return `${UI_TEXT.onlyInStreamings} ${selectedServices.length} ${UI_TEXT.streamingsCountWord}`
  }
  const names = selectedServices.map((service) => service.name)
  return `${UI_TEXT.onlyInStreamings} ${formatNameList(names)}`
}
