import type { ReactElement } from 'react'
import type { Highlight } from '../types/highlight.ts'
import { splitIntoColumns } from '../utils/columns.ts'
import PosterWallColumn from './PosterWallColumn.tsx'

const WALL_COLUMN_COUNT = 5

interface PosterWallProps {
  highlights: Highlight[]
}

function PosterWall({ highlights }: PosterWallProps): ReactElement {
  const columns = splitIntoColumns(highlights, WALL_COLUMN_COUNT)

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative -mb-10 min-h-32 flex-1 overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:left-[35%] lg:mb-0"
    >
      <div className="absolute -top-40 left-1/2 grid w-[150%] wall-tilt grid-cols-5 gap-4 lg:w-[115%]">
        {columns.map((column, columnIndex) => (
          <PosterWallColumn key={columnIndex} highlights={column} isReversed={columnIndex % 2 === 1} />
        ))}
      </div>
      <div className="absolute inset-0 bg-wall-fade-bottom lg:hidden" />
      <div className="absolute inset-0 hidden bg-wall-fade-side lg:block" />
    </div>
  )
}

export default PosterWall
