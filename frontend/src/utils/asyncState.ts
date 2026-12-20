import type { AsyncState } from '../types/asyncState.ts'

export function getDataOrDefault<T>(state: AsyncState<T>, fallback: T): T {
  return state.status === 'success' ? state.data : fallback
}
