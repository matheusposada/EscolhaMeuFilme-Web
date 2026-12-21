import type { IconType } from 'react-icons'
import { DEFAULT_GENRE_ICON, GENRE_ICONS } from '../constants/genreIcons.ts'

export function getGenreIcon(categoryValue: string): IconType {
  return GENRE_ICONS[categoryValue] ?? DEFAULT_GENRE_ICON
}
