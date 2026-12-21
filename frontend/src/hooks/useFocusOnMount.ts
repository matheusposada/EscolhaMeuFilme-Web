import { useEffect, useRef, type RefObject } from 'react'

export function useFocusOnMount<T extends HTMLElement>(): RefObject<T | null> {
  const elementRef = useRef<T>(null)

  useEffect(() => {
    elementRef.current?.focus()
  }, [])

  return elementRef
}
