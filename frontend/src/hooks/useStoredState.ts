import { useState } from 'react'
import { readStoredValue, writeStoredValue } from '../utils/storage.ts'

type StoredStateResult<T> = [value: T, setValue: (value: T) => void]

export function useStoredState<T>(
  key: string,
  isValid: (value: unknown) => value is T,
  fallback: T,
): StoredStateResult<T> {
  const [value, setValue] = useState<T>(() => readStoredValue(key, isValid, fallback))

  function updateValue(nextValue: T): void {
    setValue(nextValue)
    writeStoredValue(key, nextValue)
  }

  return [value, updateValue]
}
