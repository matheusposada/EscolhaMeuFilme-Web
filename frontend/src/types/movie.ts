import type { Category } from './category.ts'

export interface CastMemberResponse {
  nome: string
  personagem: string | null
  fotoUrl: string | null
}

export interface StreamingServiceResponse {
  nome: string
  logoUrl: string | null
}

export interface MovieDetailsResponse {
  duracaoMinutos: number | null
  diretores: string[]
  elenco: CastMemberResponse[]
  streamings: StreamingServiceResponse[]
  ondeAssistirUrl: string | null
}

export interface MovieResponse {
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

export interface StreamingService {
  name: string
  logoUrl: string | null
}

export interface MovieDetails {
  runtimeMinutes: number | null
  directors: string[]
  cast: CastMember[]
  streamingServices: StreamingService[]
  watchPageUrl: string | null
}

export interface Movie {
  title: string
  releaseDate: string | null
  rating: number
  overview: string | null
  posterUrl: string | null
  backdropUrl: string | null
  details: MovieDetails | null
}

export interface MovieDrawResult {
  movie: Movie
  category: Category
}
