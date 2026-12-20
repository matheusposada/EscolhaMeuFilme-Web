import type { Category } from './category.ts'

export interface MovieResponse {
  titulo: string
  dataLancamento: string | null
  nota: number
  sinopse: string | null
  posterUrl: string | null
  backdropUrl: string | null
}

export interface Movie {
  title: string
  releaseDate: string | null
  rating: number
  overview: string | null
  posterUrl: string | null
  backdropUrl: string | null
}

export interface MovieDrawResult {
  movie: Movie
  category: Category
}
