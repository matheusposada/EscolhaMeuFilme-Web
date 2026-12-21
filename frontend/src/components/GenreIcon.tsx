import { createElement, type ReactElement } from 'react'
import { getGenreIcon } from '../utils/genreIcon.ts'

interface GenreIconProps {
  categoryValue: string
  className?: string
}

function GenreIcon({ categoryValue, className }: GenreIconProps): ReactElement {
  return createElement(getGenreIcon(categoryValue), { 'aria-hidden': true, className })
}

export default GenreIcon
