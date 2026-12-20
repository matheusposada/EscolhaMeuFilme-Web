import type { ReactElement } from 'react'
import { FaCheck } from 'react-icons/fa6'
import { FOCUS_RING_CLASSES } from '../constants/styles.ts'
import type { StreamingService } from '../types/streaming.ts'

interface StreamingToggleProps {
  service: StreamingService
  isSelected: boolean
  onToggle: (serviceId: number) => void
}

function StreamingToggle({ service, isSelected, onToggle }: StreamingToggleProps): ReactElement {
  function handleClick(): void {
    onToggle(service.id)
  }

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={handleClick}
      className={`relative flex w-full cursor-pointer items-center gap-3 rounded-xl border p-2.5 text-left text-sm font-semibold transition-colors ${FOCUS_RING_CLASSES} ${
        isSelected
          ? 'border-accent bg-accent/15 text-foreground'
          : 'border-foreground/10 bg-foreground/5 text-foreground hover:bg-foreground/10'
      }`}
    >
      {service.logoUrl && <img src={service.logoUrl} alt="" className="size-9 shrink-0 rounded-lg object-cover" />}
      <span className="min-w-0 flex-1 leading-tight break-words">{service.name}</span>
      {isSelected && (
        <span
          aria-hidden="true"
          className="absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-accent text-accent-ink ring-2 ring-surface"
        >
          <FaCheck className="text-[10px]" />
        </span>
      )}
    </button>
  )
}

export default StreamingToggle
