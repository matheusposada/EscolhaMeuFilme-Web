import { useEffect, useRef, useState } from 'react'
import { fetchRandomMovie } from '../services/movieApi.ts'
import type { AsyncState } from '../types/asyncState.ts'
import type { Movie } from '../types/movie.ts'
import { loadAsyncState } from '../utils/loadAsyncState.ts'

interface MovieDraw {
  state: AsyncState<Movie>
  drawMovie: (category: string) => void
}

export function useMovieDraw(): MovieDraw {
  const [state, setState] = useState<AsyncState<Movie>>({ status: 'idle' })
  const controllerRef = useRef<AbortController | null>(null)

  useEffect(() => {
    return (): void => controllerRef.current?.abort()
  }, [])

  function drawMovie(category: string): void {
    // Cancela o sorteio anterior para uma resposta atrasada não sobrescrever a mais recente.
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller

    setState({ status: 'loading' })
    void loadAsyncState(() => fetchRandomMovie(category, controller.signal), setState)
  }

  return { state, drawMovie }
}
