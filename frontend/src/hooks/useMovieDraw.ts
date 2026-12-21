import { useEffect, useRef, useState } from 'react'
import { fetchRandomMovie } from '../services/movieApi.ts'
import type { AsyncState } from '../types/asyncState.ts'
import type { Category } from '../types/category.ts'
import type { MovieDrawResult } from '../types/movie.ts'
import { appendRecent } from '../utils/arrays.ts'
import { loadAsyncState } from '../utils/loadAsyncState.ts'

// Limite da memória de filmes já sorteados: mantém a URL curta e, mesmo assim, cobre os ~60 filmes de um gênero.
const MAX_REMEMBERED_MOVIES = 100

interface MovieDraw {
  state: AsyncState<MovieDrawResult>
  latestResult: MovieDrawResult | null
  drawMovie: (category: Category, streamingIds: number[]) => void
}

async function fetchMovieDrawResult(
  category: Category,
  streamingIds: number[],
  excludedMovieIds: number[],
  signal: AbortSignal,
): Promise<MovieDrawResult> {
  const movie = await fetchRandomMovie({ category: category.value, streamingIds, excludedMovieIds }, signal)
  return { movie, category }
}

export function useMovieDraw(): MovieDraw {
  const [state, setState] = useState<AsyncState<MovieDrawResult>>({ status: 'idle' })
  const [latestResult, setLatestResult] = useState<MovieDrawResult | null>(null)
  const controllerRef = useRef<AbortController | null>(null)
  // Ref, não estado: a lista só é enviada ao servidor, nunca desenhada.
  const seenMovieIdsRef = useRef<number[]>([])

  useEffect(() => {
    return (): void => controllerRef.current?.abort()
  }, [])

  // O último filme sorteado fica guardado à parte: durante um novo sorteio ou depois de um erro, a tela continua mostrando-o.
  function handleStateChange(nextState: AsyncState<MovieDrawResult>): void {
    setState(nextState)
    if (nextState.status === 'success') {
      setLatestResult(nextState.data)
      seenMovieIdsRef.current = appendRecent(seenMovieIdsRef.current, nextState.data.movie.id, MAX_REMEMBERED_MOVIES)
    }
  }

  function drawMovie(category: Category, streamingIds: number[]): void {
    // Cancela o sorteio anterior para uma resposta atrasada não sobrescrever a mais recente.
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller

    setState({ status: 'loading' })
    void loadAsyncState(
      () => fetchMovieDrawResult(category, streamingIds, seenMovieIdsRef.current, controller.signal),
      handleStateChange,
    )
  }

  return { state, latestResult, drawMovie }
}
