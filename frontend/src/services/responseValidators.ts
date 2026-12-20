import type { CategoryResponse } from '../types/category.ts'
import type { HighlightResponse } from '../types/highlight.ts'
import type { MovieResponse } from '../types/movie.ts'
import { isFiniteNumber, isNullableString, isRecord } from '../utils/typeGuards.ts'

export function isMovieResponse(value: unknown): value is MovieResponse {
  return (
    isRecord(value) &&
    typeof value.titulo === 'string' &&
    isNullableString(value.dataLancamento) &&
    isFiniteNumber(value.nota) &&
    isNullableString(value.sinopse) &&
    isNullableString(value.posterUrl) &&
    isNullableString(value.backdropUrl)
  )
}

export function isCategoryResponse(value: unknown): value is CategoryResponse {
  return isRecord(value) && Object.values(value).every(isFiniteNumber)
}

function isHighlightResponse(value: unknown): value is HighlightResponse {
  return isRecord(value) && typeof value.titulo === 'string' && typeof value.posterUrl === 'string'
}

export function isHighlightListResponse(value: unknown): value is HighlightResponse[] {
  return Array.isArray(value) && value.every(isHighlightResponse)
}
