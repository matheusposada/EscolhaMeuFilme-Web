import { useEffect, useRef, useState } from 'react'
import { fetchRandomMovie } from '../services/movieApi.ts'
import type { AsyncState } from '../types/asyncState.ts'
import type { Category } from '../types/category.ts'
import type { MovieDrawResult } from '../types/movie.ts'
import { loadAsyncState } from '../utils/loadAsyncState.ts'

interface MovieDraw {
  state: AsyncState<MovieDrawResult>
  latestResult: MovieDrawResult | null
  drawMovie: (category: Category, streamingIds: number[]) => void
}

async function fetchMovieDrawResult(
  category: Category,
  streamingIds: number[],
  signal: AbortSignal,
): Promise<MovieDrawResult> {
  const movie = await fetchRandomMovie(category.value, streamingIds, signal)
  return { movie, category }
}

export function useMovieDraw(): MovieDraw {
  const [state, setState] = useState<AsyncState<MovieDrawResult>>({ status: 'idle' })
  const [latestResult, setLatestResult] = useState<MovieDrawResult | null>(null)
  const controllerRef = useRef<AbortController | null>(null)

  useEffect(() => {
    return (): void => controllerRef.current?.abort()
  }, [])

  // O último filme sorteado fica guardado à parte: durante um novo sorteio ou depois de um erro, a tela continua mostrando-o.
  function handleStateChange(nextState: AsyncState<MovieDrawResult>): void {
    setState(nextState)
    if (nextState.status === 'success') {
      setLatestResult(nextState.data)
    }
  }

  function drawMovie(category: Category, streamingIds: number[]): void {
    // Cancela o sorteio anterior para uma resposta atrasada não sobrescrever a mais recente.
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller

    setState({ status: 'loading' })
    void loadAsyncState(() => fetchMovieDrawResult(category, streamingIds, controller.signal), handleStateChange)
  }

  return { state, latestResult, drawMovie }
}
