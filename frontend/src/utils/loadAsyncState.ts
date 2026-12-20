import type { AsyncState } from '../types/asyncState.ts'
import { isAbortError } from './errors.ts'

export async function loadAsyncState<T>(
  request: () => Promise<T>,
  onStateChange: (state: AsyncState<T>) => void,
): Promise<void> {
  try {
    const data = await request()
    onStateChange({ status: 'success', data })
  } catch (error: unknown) {
    if (isAbortError(error)) {
      return
    }
    onStateChange({ status: 'error', error })
  }
}
