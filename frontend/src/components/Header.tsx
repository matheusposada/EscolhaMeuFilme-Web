import type { ReactElement } from 'react'
import { UI_TEXT } from '../constants/messages.ts'
import Logo from './Logo.tsx'

function Header(): ReactElement {
  return (
    <header className="mb-8 flex flex-col items-center gap-6 text-center">
      <Logo />
      <div>
        <h1 className="mb-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{UI_TEXT.headline}</h1>
        <p className="text-muted">{UI_TEXT.subtitle}</p>
      </div>
    </header>
  )
}

export default Header
