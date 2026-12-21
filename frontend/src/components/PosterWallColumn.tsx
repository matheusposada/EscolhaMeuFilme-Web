import type { ReactElement } from 'react'
import type { Highlight } from '../types/highlight.ts'

interface PosterWallColumnProps {
  highlights: Highlight[]
  isReversed: boolean
}

function PosterWallColumn({ highlights, isReversed }: PosterWallColumnProps): ReactElement {
  // A lista aparece duas vezes: a animação sobe metade da coluna e recomeça sem emenda visível.
  const loopedHighlights = [...highlights, ...highlights]

  return (
    <div
      className={`flex flex-col gap-4 motion-reduce:animate-none ${isReversed ? 'animate-wall-down' : 'animate-wall-up'}`}
    >
      {loopedHighlights.map((highlight, index) => (
        <img
          key={`${highlight.posterUrl}-${index}`}
          src={highlight.posterUrl}
          alt=""
          className="aspect-2/3 w-full rounded-xl object-cover"
        />
      ))}
    </div>
  )
}

export default PosterWallColumn
