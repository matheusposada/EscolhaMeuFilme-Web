import { useEffect, useRef, useState } from 'react'
import { fetchRandomMovie } from '../services/movieApi.ts'
import type { AsyncState, AsyncStatus } from '../types/asyncState.ts'
import type { Category } from '../types/category.ts'
import type { MovieDrawResult } from '../types/movie.ts'
import { loadAsyncState } from '../utils/loadAsyncState.ts'

interface MovieDraw {
  status: AsyncStatus
  latestResult: MovieDrawResult | null
  drawMovie: (category: Category) => void
}

async function fetchMovieDrawResult(category: Category, signal: AbortSignal): Promise<MovieDrawResult> {
  const movie = await fetchRandomMovie(category.value, signal)
  return { movie, category }
}

export function useMovieDraw(): MovieDraw {
  const [status, setStatus] = useState<AsyncStatus>('idle')
  const [latestResult, setLatestResult] = useState<MovieDrawResult | null>(null)
  const controllerRef = useRef<AbortController | null>(null)

  useEffect(() => {
    return (): void => controllerRef.current?.abort()
  }, [])

  // O último filme sorteado fica guardado à parte: durante um novo sorteio ou depois de um erro, a tela continua mostrando-o.
  function handleStateChange(state: AsyncState<MovieDrawResult>): void {
    setStatus(state.status)
    if (state.status === 'success') {
      setLatestResult(state.data)
    }
  }

  function drawMovie(category: Category): void {
    // Cancela o sorteio anterior para uma resposta atrasada não sobrescrever a mais recente.
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller

    setStatus('loading')
    void loadAsyncState(() => fetchMovieDrawResult(category, controller.signal), handleStateChange)
  }

  return { status, latestResult, drawMovie }
}
