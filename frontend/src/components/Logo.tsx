import type { ReactElement } from 'react'
import { FaClapperboard } from 'react-icons/fa6'
import { UI_TEXT } from '../constants/messages.ts'

function Logo(): ReactElement {
  return (
    <span className="flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight">
      <span aria-hidden="true" className="grid size-9 place-items-center rounded-[10px] bg-accent text-accent-ink">
        <FaClapperboard />
      </span>
      {UI_TEXT.brandName}
    </span>
  )
}

export default Logo
