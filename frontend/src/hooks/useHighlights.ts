import { fetchHighlights } from '../services/movieApi.ts'
import type { AsyncState } from '../types/asyncState.ts'
import type { Highlight } from '../types/highlight.ts'
import { useAsyncResource } from './useAsyncResource.ts'

export function useHighlights(): AsyncState<Highlight[]> {
  return useAsyncResource(fetchHighlights)
}
