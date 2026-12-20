import type { Category, CategoryResponse } from '../types/category.ts'
import type { Highlight, HighlightResponse } from '../types/highlight.ts'
import type { Movie, MovieResponse } from '../types/movie.ts'
import { capitalizeFirstLetter, toNullIfBlank } from '../utils/text.ts'

const CATEGORY_SORT_LOCALE = 'pt-BR'

export function toMovie(response: MovieResponse): Movie {
  return {
    title: response.titulo,
    releaseDate: toNullIfBlank(response.dataLancamento),
    rating: response.nota,
    overview: toNullIfBlank(response.sinopse),
    posterUrl: toNullIfBlank(response.posterUrl),
    backdropUrl: toNullIfBlank(response.backdropUrl),
  }
}

function toCategory(name: string): Category {
  return { value: name, label: capitalizeFirstLetter(name) }
}

function compareCategoriesByLabel(first: Category, second: Category): number {
  return first.label.localeCompare(second.label, CATEGORY_SORT_LOCALE)
}

export function toCategories(response: CategoryResponse): Category[] {
  return Object.keys(response).map(toCategory).sort(compareCategoriesByLabel)
}

function toHighlight(response: HighlightResponse): Highlight {
  return { title: response.titulo, posterUrl: response.posterUrl }
}

export function toHighlights(response: HighlightResponse[]): Highlight[] {
  return response.map(toHighlight)
}
