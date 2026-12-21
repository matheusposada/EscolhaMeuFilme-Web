import type { IconType } from 'react-icons'
import { FaRegStar, FaStar, FaStarHalfStroke } from 'react-icons/fa6'

export type StarKind = 'full' | 'half' | 'empty'

export const STAR_COUNT = 5

export const STAR_ICONS: Record<StarKind, IconType> = {
  full: FaStar,
  half: FaStarHalfStroke,
  empty: FaRegStar,
}
