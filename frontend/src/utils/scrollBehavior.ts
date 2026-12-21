import { REDUCED_MOTION_QUERY } from '../constants/mediaQueries.ts'

export function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches ? 'auto' : 'smooth'
}
