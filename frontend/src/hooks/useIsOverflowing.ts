import { useEffect, useRef, useState, type RefObject } from 'react'

type OverflowResult<T extends HTMLElement> = [elementRef: RefObject<T | null>, isOverflowing: boolean]

// Mede de novo sempre que o tamanho muda (giro da tela, fonte carregando, texto expandido ou recolhido).
export function useIsOverflowing<T extends HTMLElement>(): OverflowResult<T> {
  const elementRef = useRef<T>(null)
  const [isOverflowing, setIsOverflowing] = useState(false)

  useEffect(() => {
    const element = elementRef.current
    if (!element) {
      return
    }
    const observer = new ResizeObserver(() => setIsOverflowing(element.scrollHeight > element.clientHeight))
    observer.observe(element)
    return (): void => observer.disconnect()
  }, [])

  return [elementRef, isOverflowing]
}
