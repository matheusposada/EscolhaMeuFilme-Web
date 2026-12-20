import type { ReactElement } from 'react'
import { UI_TEXT } from '../constants/messages.ts'
import { FOCUS_RING_CLASSES } from '../constants/styles.ts'

interface DrawButtonProps {
  isLoading: boolean
  isDisabled: boolean
}

function DrawButton({ isLoading, isDisabled }: DrawButtonProps): ReactElement {
  return (
    <button
      type="submit"
      disabled={isDisabled || isLoading}
      className={`cursor-pointer rounded-[10px] bg-accent px-8 py-3.5 font-semibold whitespace-nowrap text-white transition-colors enabled:hover:bg-accent-hover enabled:active:scale-98 disabled:cursor-not-allowed disabled:bg-disabled disabled:text-muted ${FOCUS_RING_CLASSES}`}
    >
      {isLoading ? UI_TEXT.drawingButton : UI_TEXT.drawButton}
    </button>
  )
}

export default DrawButton
