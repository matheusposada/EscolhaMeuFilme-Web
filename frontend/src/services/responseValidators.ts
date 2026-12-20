import type { CategoryResponse } from '../types/category.ts'
import type { HighlightResponse } from '../types/highlight.ts'
import type { CastMemberResponse, MovieDetailsResponse, MovieResponse } from '../types/movie.ts'
import type { StreamingServiceResponse } from '../types/streaming.ts'
import {
  isArrayOf,
  isFiniteNumber,
  isNullableFiniteNumber,
  isNullableString,
  isRecord,
  isString,
} from '../utils/typeGuards.ts'

function isCastMemberResponse(value: unknown): value is CastMemberResponse {
  return (
    isRecord(value) && isString(value.nome) && isNullableString(value.personagem) && isNullableString(value.fotoUrl)
  )
}

function isStreamingServiceResponse(value: unknown): value is StreamingServiceResponse {
  return isRecord(value) && isFiniteNumber(value.id) && isString(value.nome) && isNullableString(value.logoUrl)
}

function isMovieDetailsResponse(value: unknown): value is MovieDetailsResponse {
  return (
    isRecord(value) &&
    isNullableFiniteNumber(value.duracaoMinutos) &&
    isArrayOf(value.diretores, isString) &&
    isArrayOf(value.elenco, isCastMemberResponse) &&
    isArrayOf(value.streamings, isStreamingServiceResponse) &&
    isNullableString(value.ondeAssistirUrl)
  )
}

function isNullableMovieDetailsResponse(value: unknown): value is MovieDetailsResponse | null {
  return value === null || isMovieDetailsResponse(value)
}

export function isMovieResponse(value: unknown): value is MovieResponse {
  return (
    isRecord(value) &&
    isFiniteNumber(value.id) &&
    typeof value.titulo === 'string' &&
    isNullableString(value.dataLancamento) &&
    isFiniteNumber(value.nota) &&
    isNullableString(value.sinopse) &&
    isNullableString(value.posterUrl) &&
    isNullableString(value.backdropUrl) &&
    isNullableMovieDetailsResponse(value.detalhes)
  )
}

export function isCategoryResponse(value: unknown): value is CategoryResponse {
  return isRecord(value) && Object.values(value).every(isFiniteNumber)
}

function isHighlightResponse(value: unknown): value is HighlightResponse {
  return isRecord(value) && typeof value.titulo === 'string' && typeof value.posterUrl === 'string'
}

export function isStreamingServiceListResponse(value: unknown): value is StreamingServiceResponse[] {
  return isArrayOf(value, isStreamingServiceResponse)
}

export function isHighlightListResponse(value: unknown): value is HighlightResponse[] {
  return isArrayOf(value, isHighlightResponse)
}
