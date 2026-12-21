import type { ReactElement } from 'react'
import type { StreamingService } from '../types/streaming.ts'

interface StreamingLogoProps {
  service: StreamingService
}

function StreamingLogo({ service }: StreamingLogoProps): ReactElement {
  if (!service.logoUrl) {
    return <span className="rounded-lg bg-surface px-3 py-2 text-sm font-semibold">{service.name}</span>
  }

  return (
    <img
      src={service.logoUrl}
      alt={service.name}
      title={service.name}
      className="size-10 rounded-lg object-cover ring-1 ring-foreground/15"
    />
  )
}

export default StreamingLogo
