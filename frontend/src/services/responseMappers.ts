import type { Category, CategoryResponse } from '../types/category.ts'
import type { Highlight, HighlightResponse } from '../types/highlight.ts'
import type {
  CastMember,
  CastMemberResponse,
  Movie,
  MovieDetails,
  MovieDetailsResponse,
  MovieResponse,
} from '../types/movie.ts'
import type { StreamingService, StreamingServiceResponse } from '../types/streaming.ts'
import { capitalizeFirstLetter, toNullIfBlank } from '../utils/text.ts'

const CATEGORY_SORT_LOCALE = 'pt-BR'

function toCastMember(response: CastMemberResponse): CastMember {
  return {
    name: response.nome,
    character: toNullIfBlank(response.personagem),
    photoUrl: toNullIfBlank(response.fotoUrl),
  }
}

function toStreamingService(response: StreamingServiceResponse): StreamingService {
  return { id: response.id, name: response.nome, logoUrl: toNullIfBlank(response.logoUrl) }
}

export function toStreamingServices(response: StreamingServiceResponse[]): StreamingService[] {
  return response.map(toStreamingService)
}

function toMovieDetails(response: MovieDetailsResponse): MovieDetails {
  return {
    runtimeMinutes: response.duracaoMinutos,
    directors: response.diretores,
    cast: response.elenco.map(toCastMember),
    streamingServices: response.streamings.map(toStreamingService),
    watchPageUrl: toNullIfBlank(response.ondeAssistirUrl),
  }
}

export function toMovie(response: MovieResponse): Movie {
  return {
    id: response.id,
    title: response.titulo,
    releaseDate: toNullIfBlank(response.dataLancamento),
    rating: response.nota,
    overview: toNullIfBlank(response.sinopse),
    posterUrl: toNullIfBlank(response.posterUrl),
    backdropUrl: toNullIfBlank(response.backdropUrl),
    details: response.detalhes ? toMovieDetails(response.detalhes) : null,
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
