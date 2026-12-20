// O localStorage pode estar bloqueado (navegação privada, cota cheia): nesse caso a escolha só não é lembrada.
export function readStoredValue<T>(key: string, isValid: (value: unknown) => value is T, fallback: T): T {
  try {
    const storedText = window.localStorage.getItem(key)
    const storedValue: unknown = storedText === null ? null : JSON.parse(storedText)
    return isValid(storedValue) ? storedValue : fallback
  } catch {
    return fallback
  }
}

export function writeStoredValue(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}
