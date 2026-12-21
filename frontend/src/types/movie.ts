import type { Category } from './category.ts'
import type { StreamingService, StreamingServiceResponse } from './streaming.ts'

export interface CastMemberResponse {
  nome: string
  personagem: string | null
  fotoUrl: string | null
}

export interface MovieDetailsResponse {
  duracaoMinutos: number | null
  diretores: string[]
  elenco: CastMemberResponse[]
  streamings: StreamingServiceResponse[]
  ondeAssistirUrl: string | null
}

export interface MovieResponse {
  id: number
  titulo: string
  dataLancamento: string | null
  nota: number
  sinopse: string | null
  posterUrl: string | null
  backdropUrl: string | null
  detalhes: MovieDetailsResponse | null
}

export interface CastMember {
  name: string
  character: string | null
  photoUrl: string | null
}

export interface MovieDetails {
  runtimeMinutes: number | null
  directors: string[]
  cast: CastMember[]
  streamingServices: StreamingService[]
  watchPageUrl: string | null
}

export interface Movie {
  id: number
  title: string
  releaseDate: string | null
  rating: number
  overview: string | null
  posterUrl: string | null
  backdropUrl: string | null
  details: MovieDetails | null
}

export interface RandomMovieQuery {
  category: string
  streamingIds: number[]
  excludedMovieIds: number[]
}

export interface MovieDrawResult {
  movie: Movie
  category: Category
}
