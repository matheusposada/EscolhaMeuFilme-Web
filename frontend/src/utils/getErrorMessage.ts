import { UI_TEXT } from '../constants/messages.ts'
import type { AsyncState, AsyncStatus } from '../types/asyncState.ts'
import { isNotFoundError } from './errors.ts'

export function getErrorMessage(categoriesStatus: AsyncStatus, drawState: AsyncState<unknown>): string | null {
  if (categoriesStatus === 'error') {
    return UI_TEXT.categoriesError
  }
  if (drawState.status !== 'error') {
    return null
  }
  return isNotFoundError(drawState.error) ? UI_TEXT.noMoviesWithStreamings : UI_TEXT.drawError
}
