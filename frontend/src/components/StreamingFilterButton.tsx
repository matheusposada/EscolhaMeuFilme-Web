import type { ReactElement } from 'react'
import { FaTv } from 'react-icons/fa6'
import { UI_TEXT } from '../constants/messages.ts'
import { FOCUS_RING_CLASSES } from '../constants/styles.ts'
import { buildStreamingFilterLabel } from '../utils/formatters.ts'

interface StreamingFilterButtonProps {
  selectedCount: number
  onOpen: () => void
}

function StreamingFilterButton({ selectedCount, onOpen }: StreamingFilterButtonProps): ReactElement {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={buildStreamingFilterLabel(selectedCount)}
      className={`hidden shrink-0 cursor-pointer items-center gap-2 rounded-full border border-foreground/25 bg-background/60 px-3.5 py-2 text-sm font-semibold backdrop-blur-sm transition-colors hover:border-foreground/60 sm:inline-flex ${FOCUS_RING_CLASSES}`}
    >
      <FaTv aria-hidden="true" />
      {UI_TEXT.streamingFilterTitle}
      {selectedCount > 0 && (
        <span
          aria-hidden="true"
          className="grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-bold text-accent-ink"
        >
          {selectedCount}
        </span>
      )}
    </button>
  )
}

export default StreamingFilterButton
