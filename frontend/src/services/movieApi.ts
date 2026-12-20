import {
  API_ENDPOINTS,
  CATEGORY_QUERY_PARAM,
  STREAMINGS_QUERY_PARAM,
  STREAMINGS_QUERY_SEPARATOR,
} from '../constants/api.ts'
import type { Category } from '../types/category.ts'
import type { Highlight } from '../types/highlight.ts'
import type { Movie } from '../types/movie.ts'
import type { StreamingService } from '../types/streaming.ts'
import { HttpError } from '../utils/errors.ts'
import { toCategories, toHighlights, toMovie, toStreamingServices } from './responseMappers.ts'
import {
  isCategoryResponse,
  isHighlightListResponse,
  isMovieResponse,
  isStreamingServiceListResponse,
} from './responseValidators.ts'

async function fetchJson(url: string, signal: AbortSignal): Promise<unknown> {
  const response = await fetch(url, { signal })

  if (!response.ok) {
    throw new HttpError(url, response.status)
  }

  const body: unknown = await response.json()
  return body
}

function buildRandomMovieUrl(category: string, streamingIds: number[]): string {
  const query = new URLSearchParams({ [CATEGORY_QUERY_PARAM]: category })
  if (streamingIds.length > 0) {
    query.set(STREAMINGS_QUERY_PARAM, streamingIds.join(STREAMINGS_QUERY_SEPARATOR))
  }
  return `${API_ENDPOINTS.randomMovie}?${query.toString()}`
}

export async function fetchCategories(signal: AbortSignal): Promise<Category[]> {
  const body = await fetchJson(API_ENDPOINTS.categories, signal)

  if (!isCategoryResponse(body)) {
    throw new Error('A lista de categorias veio em um formato inesperado.')
  }

  return toCategories(body)
}

export async function fetchRandomMovie(
  category: string,
  streamingIds: number[],
  signal: AbortSignal,
): Promise<Movie> {
  const body = await fetchJson(buildRandomMovieUrl(category, streamingIds), signal)

  if (!isMovieResponse(body)) {
    throw new Error('O filme sorteado veio em um formato inesperado.')
  }

  return toMovie(body)
}

export async function fetchHighlights(signal: AbortSignal): Promise<Highlight[]> {
  const body = await fetchJson(API_ENDPOINTS.highlights, signal)

  if (!isHighlightListResponse(body)) {
    throw new Error('A lista de destaques veio em um formato inesperado.')
  }

  return toHighlights(body)
}

export async function fetchStreamingServices(signal: AbortSignal): Promise<StreamingService[]> {
  const body = await fetchJson(API_ENDPOINTS.streamingServices, signal)

  if (!isStreamingServiceListResponse(body)) {
    throw new Error('A lista de streamings veio em um formato inesperado.')
  }

  return toStreamingServices(body)
}
