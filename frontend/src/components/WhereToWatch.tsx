import { useId, type ReactElement } from 'react'
import { FaArrowUpRightFromSquare } from 'react-icons/fa6'
import { UI_TEXT } from '../constants/messages.ts'
import { FOCUS_RING_CLASSES } from '../constants/styles.ts'
import type { MovieDetails } from '../types/movie.ts'
import StreamingLogo from './StreamingLogo.tsx'

interface WhereToWatchProps {
  details: MovieDetails
}

function WhereToWatch({ details }: WhereToWatchProps): ReactElement {
  const titleId = useId()
  const { streamingServices, watchPageUrl } = details

  return (
    <section aria-labelledby={titleId}>
      <h2 id={titleId} className="mb-2 text-xs font-semibold tracking-wider text-muted uppercase">
        {UI_TEXT.whereToWatchTitle}
      </h2>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {streamingServices.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {streamingServices.map((service) => (
              <li key={service.name}>
                <StreamingLogo service={service} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">{UI_TEXT.noStreaming}</p>
        )}
        {watchPageUrl && (
          <a
            href={watchPageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-accent underline-offset-4 hover:underline ${FOCUS_RING_CLASSES}`}
          >
            {UI_TEXT.allWatchOptions}
            <FaArrowUpRightFromSquare aria-hidden="true" className="text-xs" />
            <span className="sr-only">{UI_TEXT.opensInNewTab}</span>
          </a>
        )}
      </div>
      <p className="mt-1.5 text-xs text-muted">{UI_TEXT.streamingAttribution}</p>
    </section>
  )
}

export default WhereToWatch
