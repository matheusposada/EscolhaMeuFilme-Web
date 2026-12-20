import type { ReactElement } from 'react'
import { FaFilm } from 'react-icons/fa6'
import { UI_TEXT } from '../constants/messages.ts'

function Header(): ReactElement {
  return (
    <header className="mb-8 text-center">
      <h1 className="mb-2 flex items-center justify-center gap-3 font-display text-3xl tracking-tight sm:text-4xl">
        <FaFilm aria-hidden="true" className="text-accent" />
        {UI_TEXT.title}
      </h1>
      <p className="text-muted">{UI_TEXT.subtitle}</p>
    </header>
  )
}

export default Header
