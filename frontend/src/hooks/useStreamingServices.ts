import { fetchStreamingServices } from '../services/movieApi.ts'
import type { AsyncState } from '../types/asyncState.ts'
import type { StreamingService } from '../types/streaming.ts'
import { useAsyncResource } from './useAsyncResource.ts'

export function useStreamingServices(): AsyncState<StreamingService[]> {
  return useAsyncResource(fetchStreamingServices)
}
