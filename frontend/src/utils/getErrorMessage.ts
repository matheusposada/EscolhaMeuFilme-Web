import { UI_TEXT } from '../constants/messages.ts'
import type { AsyncStatus } from '../types/asyncState.ts'

export function getErrorMessage(categoriesStatus: AsyncStatus, drawStatus: AsyncStatus): string | null {
  if (categoriesStatus === 'error') {
    return UI_TEXT.categoriesError
  }
  if (drawStatus === 'error') {
    return UI_TEXT.drawError
  }
  return null
}
