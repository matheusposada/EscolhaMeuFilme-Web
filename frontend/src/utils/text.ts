export function capitalizeFirstLetter(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function toNullIfBlank(text: string | null): string | null {
  if (text === null || text.trim() === '') {
    return null
  }
  return text
}
