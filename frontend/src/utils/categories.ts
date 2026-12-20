import type { Category } from '../types/category.ts'

export function findSelectedCategory(categories: Category[], selectedValue: string): Category | undefined {
  return categories.find((category) => category.value === selectedValue) ?? categories[0]
}
