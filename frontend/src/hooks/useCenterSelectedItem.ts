import { useEffect, useRef, type RefObject } from 'react'
import { getScrollBehavior } from '../utils/scrollBehavior.ts'

const SELECTED_ITEM_SELECTOR = '[aria-pressed="true"]'

// Rola só o contêiner (scrollTo), e não a página: scrollIntoView também moveria a tela na vertical.
export function useCenterSelectedItem<T extends HTMLElement>(selectedKey: string | undefined): RefObject<T | null> {
  const containerRef = useRef<T>(null)

  useEffect(() => {
    const container = containerRef.current
    const selectedItem = container?.querySelector<HTMLElement>(SELECTED_ITEM_SELECTOR)
    if (!container || !selectedItem) {
      return
    }
    const centeredLeft = selectedItem.offsetLeft - (container.clientWidth - selectedItem.offsetWidth) / 2
    container.scrollTo({ left: centeredLeft, behavior: getScrollBehavior() })
  }, [selectedKey])

  return containerRef
}
