export const API_ENDPOINTS = {
  categories: '/filmes/categorias',
  randomMovie: '/filmes/sortear',
  highlights: '/filmes/destaques',
  streamingServices: '/filmes/streamings',
} as const

export const CATEGORY_QUERY_PARAM = 'categoria'
export const STREAMINGS_QUERY_PARAM = 'streamings'
export const EXCLUDED_MOVIES_QUERY_PARAM = 'excluir'
export const ID_LIST_SEPARATOR = ','
