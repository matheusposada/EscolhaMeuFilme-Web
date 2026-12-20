import { useState } from 'react'

type ToggleResult = [value: boolean, toggle: () => void]

export function useToggle(initialValue: boolean): ToggleResult {
  const [value, setValue] = useState(initialValue)

  function toggle(): void {
    setValue((currentValue) => !currentValue)
  }

  return [value, toggle]
}
