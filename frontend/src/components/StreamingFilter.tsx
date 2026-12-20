import { useState, type ReactElement } from 'react'
import { FaTv } from 'react-icons/fa6'
import { UI_TEXT } from '../constants/messages.ts'
import { FOCUS_RING_CLASSES } from '../constants/styles.ts'
import type { StreamingService } from '../types/streaming.ts'
import { buildStreamingFilterLabel } from '../utils/formatters.ts'
import StreamingDialog from './StreamingDialog.tsx'

interface StreamingFilterProps {
  services: StreamingService[]
  selectedIds: number[]
  onToggle: (serviceId: number) => void
  onClear: () => void
}

function StreamingFilter({ services, selectedIds, onToggle, onClear }: StreamingFilterProps): ReactElement {
  const [isOpen, setIsOpen] = useState(false)
  const selectedCount = selectedIds.length

  function handleOpen(): void {
    setIsOpen(true)
  }

  function handleClose(): void {
    setIsOpen(false)
  }

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        aria-haspopup="dialog"
        aria-label={buildStreamingFilterLabel(selectedCount)}
        className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-foreground/25 bg-background/60 px-3.5 py-2 text-sm font-semibold backdrop-blur-sm transition-colors hover:border-foreground/60 ${FOCUS_RING_CLASSES}`}
      >
        <FaTv aria-hidden="true" />
        <span className="hidden sm:inline">{UI_TEXT.streamingFilterTitle}</span>
        {selectedCount > 0 && (
          <span
            aria-hidden="true"
            className="grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-bold text-accent-ink"
          >
            {selectedCount}
          </span>
        )}
      </button>
      <StreamingDialog
        isOpen={isOpen}
        services={services}
        selectedIds={selectedIds}
        onToggle={onToggle}
        onClear={onClear}
        onClose={handleClose}
      />
    </>
  )
}

export default StreamingFilter
