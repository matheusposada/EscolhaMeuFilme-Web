import { useEffect, useState } from 'react'
import type { AsyncState } from '../types/asyncState.ts'
import { loadAsyncState } from '../utils/loadAsyncState.ts'

type ResourceRequest<T> = (signal: AbortSignal) => Promise<T>

// O request precisa ser estável (função de módulo), senão o efeito roda a cada render.
export function useAsyncResource<T>(request: ResourceRequest<T>): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    void loadAsyncState(() => request(controller.signal), setState)
    return (): void => controller.abort()
  }, [request])

  return state
}
