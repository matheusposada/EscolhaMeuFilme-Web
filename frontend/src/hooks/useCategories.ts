import { useEffect, useState } from 'react'
import { fetchCategories } from '../services/movieApi.ts'
import type { AsyncState } from '../types/asyncState.ts'
import type { Category } from '../types/category.ts'
import { loadAsyncState } from '../utils/loadAsyncState.ts'

export function useCategories(): AsyncState<Category[]> {
  const [state, setState] = useState<AsyncState<Category[]>>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    void loadAsyncState(() => fetchCategories(controller.signal), setState)
    return (): void => controller.abort()
  }, [])

  return state
}
