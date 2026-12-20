import type { ReactElement } from 'react'
import { FaRotate } from 'react-icons/fa6'

interface FlipHintProps {
  label: string
}

function FlipHint({ label }: FlipHintProps): ReactElement {
  return (
    <span
      aria-hidden="true"
      className="flex items-center gap-2 rounded-full bg-black/70 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md"
    >
      <FaRotate />
      {label}
    </span>
  )
}

export default FlipHint
