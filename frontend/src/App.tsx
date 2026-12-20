import { useState, type ReactElement } from 'react'
import HomeScreen from './components/HomeScreen.tsx'
import MovieScreen from './components/MovieScreen.tsx'
import { useCategories } from './hooks/useCategories.ts'
import { useHighlights } from './hooks/useHighlights.ts'
import { useMovieDraw } from './hooks/useMovieDraw.ts'
import type { Category } from './types/category.ts'
import { getDataOrDefault } from './utils/asyncState.ts'
import { findSelectedCategory } from './utils/categories.ts'
import { getErrorMessage } from './utils/getErrorMessage.ts'
import { pickRandomItem } from './utils/random.ts'

function App(): ReactElement {
  const categoriesState = useCategories()
  const highlightsState = useHighlights()
  const { status: drawStatus, latestResult, drawMovie } = useMovieDraw()
  const [selectedValue, setSelectedValue] = useState('')

  const categories = getDataOrDefault(categoriesState, [])
  const selectedCategory = findSelectedCategory(categories, selectedValue)
  const isDrawing = drawStatus === 'loading'
  const errorMessage = getErrorMessage(categoriesState.status, drawStatus)

  function drawCategory(category: Category): void {
    setSelectedValue(category.value)
    drawMovie(category)
  }

  function handleDraw(): void {
    if (selectedCategory && !isDrawing) {
      drawMovie(selectedCategory)
    }
  }

  function handleSurprise(): void {
    const randomCategory = pickRandomItem(categories)
    if (randomCategory && !isDrawing) {
      drawCategory(randomCategory)
    }
  }

  return (
    <main>
      {latestResult ? (
        <MovieScreen
          result={latestResult}
          categories={categories}
          selectedCategory={selectedCategory}
          isDrawing={isDrawing}
          errorMessage={errorMessage}
          onDraw={handleDraw}
          onSurprise={handleSurprise}
          onCategorySelect={drawCategory}
        />
      ) : (
        <HomeScreen
          categories={categories}
          selectedCategory={selectedCategory}
          highlights={getDataOrDefault(highlightsState, [])}
          isLoadingCategories={categoriesState.status === 'loading'}
          isDrawing={isDrawing}
          errorMessage={errorMessage}
          onCategoryChange={setSelectedValue}
          onDraw={handleDraw}
          onSurprise={handleSurprise}
        />
      )}
    </main>
  )
}

export default App
