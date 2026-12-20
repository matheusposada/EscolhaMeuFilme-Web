import { useEffect, useRef, useState } from 'react'
import { fetchRandomMovie } from '../services/movieApi.ts'
import type { AsyncState } from '../types/asyncState.ts'
import type { Category } from '../types/category.ts'
import type { MovieDrawResult } from '../types/movie.ts'
import { loadAsyncState } from '../utils/loadAsyncState.ts'

interface MovieDraw {
  state: AsyncState<MovieDrawResult>
  drawMovie: (category: Category) => void
}

async function fetchMovieDrawResult(category: Category, signal: AbortSignal): Promise<MovieDrawResult> {
  const movie = await fetchRandomMovie(category.value, signal)
  return { movie, category }
}

export function useMovieDraw(): MovieDraw {
  const [state, setState] = useState<AsyncState<MovieDrawResult>>({ status: 'idle' })
  const controllerRef = useRef<AbortController | null>(null)

  useEffect(() => {
    return (): void => controllerRef.current?.abort()
  }, [])

  function drawMovie(category: Category): void {
    // Cancela o sorteio anterior para uma resposta atrasada não sobrescrever a mais recente.
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller

    setState({ status: 'loading' })
    void loadAsyncState(() => fetchMovieDrawResult(category, controller.signal), setState)
  }

  return { state, drawMovie }
}
