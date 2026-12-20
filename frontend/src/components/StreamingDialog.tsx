import { useId, type MouseEvent, type ReactElement } from 'react'
import { FaCheck, FaXmark } from 'react-icons/fa6'
import { UI_TEXT } from '../constants/messages.ts'
import { FOCUS_RING_CLASSES } from '../constants/styles.ts'
import { useModalDialog } from '../hooks/useModalDialog.ts'
import type { StreamingService } from '../types/streaming.ts'
import Button from './Button.tsx'
import StreamingToggle from './StreamingToggle.tsx'

interface StreamingDialogProps {
  isOpen: boolean
  services: StreamingService[]
  selectedIds: number[]
  onToggle: (serviceId: number) => void
  onClear: () => void
  onClose: () => void
}

function StreamingDialog({
  isOpen,
  services,
  selectedIds,
  onToggle,
  onClear,
  onClose,
}: StreamingDialogProps): ReactElement {
  const dialogRef = useModalDialog(isOpen)
  const titleId = useId()
  const descriptionId = useId()

  // Clique no fundo escurecido cai no próprio <dialog>, fora da caixa de conteúdo.
  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>): void {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onClose}
      onClick={handleBackdropClick}
      className="m-auto max-h-[calc(100svh-2rem)] w-[min(34rem,calc(100%-2rem))] overflow-y-auto rounded-2xl border border-border bg-surface text-foreground shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div className="p-5 sm:p-6">
        <div className="mb-2 flex items-center justify-between gap-4">
          <h2 id={titleId} className="font-display text-xl font-bold">
            {UI_TEXT.streamingFilterTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={UI_TEXT.closeButton}
            className={`grid size-9 cursor-pointer place-items-center rounded-full text-muted hover:bg-foreground/10 hover:text-foreground ${FOCUS_RING_CLASSES}`}
          >
            <FaXmark aria-hidden="true" />
          </button>
        </div>
        <p id={descriptionId} className="mb-5 text-sm text-muted">
          {UI_TEXT.streamingFilterDescription}
        </p>
        <ul className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {services.map((service) => (
            <li key={service.id}>
              <StreamingToggle service={service} isSelected={selectedIds.includes(service.id)} onToggle={onToggle} />
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClear}
            disabled={selectedIds.length === 0}
            className={`cursor-pointer rounded-sm px-2 text-sm font-semibold text-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING_CLASSES}`}
          >
            {UI_TEXT.clearSelection}
          </button>
          <Button type="button" variant="primary" Icon={FaCheck} label={UI_TEXT.doneButton} onClick={onClose} />
        </div>
      </div>
    </dialog>
  )
}

export default StreamingDialog
