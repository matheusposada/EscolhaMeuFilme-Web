import { fetchCategories } from '../services/movieApi.ts'
import type { AsyncState } from '../types/asyncState.ts'
import type { Category } from '../types/category.ts'
import { useAsyncResource } from './useAsyncResource.ts'

export function useCategories(): AsyncState<Category[]> {
  return useAsyncResource(fetchCategories)
}
