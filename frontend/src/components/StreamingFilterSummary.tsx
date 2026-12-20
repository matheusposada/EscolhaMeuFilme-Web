import type { ReactElement } from 'react'
import { FaTv } from 'react-icons/fa6'
import { UI_TEXT } from '../constants/messages.ts'
import { FOCUS_RING_CLASSES } from '../constants/styles.ts'
import type { StreamingService } from '../types/streaming.ts'
import { buildStreamingSummary } from '../utils/formatters.ts'

interface StreamingFilterSummaryProps {
  selectedServices: StreamingService[]
  onOpen: () => void
}

function StreamingFilterSummary({ selectedServices, onOpen }: StreamingFilterSummaryProps): ReactElement {
  const hasSelection = selectedServices.length > 0

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className={`group inline-flex cursor-pointer items-start gap-2 rounded-sm text-left text-sm text-muted transition-colors hover:text-foreground ${FOCUS_RING_CLASSES}`}
    >
      <FaTv aria-hidden="true" className={`mt-0.5 shrink-0 ${hasSelection ? 'text-accent' : ''}`} />
      <span>
        {buildStreamingSummary(selectedServices)}
        {' · '}
        <span className="font-semibold text-accent underline-offset-4 group-hover:underline">
          {hasSelection ? UI_TEXT.changeStreamings : UI_TEXT.chooseStreamings}
        </span>
      </span>
    </button>
  )
}

export default StreamingFilterSummary
