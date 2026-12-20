import { API_ENDPOINTS, CATEGORY_QUERY_PARAM } from '../constants/api.ts'
import type { Category } from '../types/category.ts'
import type { Movie } from '../types/movie.ts'
import { toCategories, toMovie } from './responseMappers.ts'
import { isCategoryResponse, isMovieResponse } from './responseValidators.ts'

async function fetchJson(url: string, signal: AbortSignal): Promise<unknown> {
  const response = await fetch(url, { signal })

  if (!response.ok) {
    throw new Error(`A requisição para ${url} falhou com status ${response.status}.`)
  }

  const body: unknown = await response.json()
  return body
}

function buildRandomMovieUrl(category: string): string {
  const query = new URLSearchParams({ [CATEGORY_QUERY_PARAM]: category })
  return `${API_ENDPOINTS.randomMovie}?${query.toString()}`
}

export async function fetchCategories(signal: AbortSignal): Promise<Category[]> {
  const body = await fetchJson(API_ENDPOINTS.categories, signal)

  if (!isCategoryResponse(body)) {
    throw new Error('A lista de categorias veio em um formato inesperado.')
  }

  return toCategories(body)
}

export async function fetchRandomMovie(category: string, signal: AbortSignal): Promise<Movie> {
  const body = await fetchJson(buildRandomMovieUrl(category), signal)

  if (!isMovieResponse(body)) {
    throw new Error('O filme sorteado veio em um formato inesperado.')
  }

  return toMovie(body)
}
