import { useState, type ReactElement } from 'react'
import HomeScreen from './components/HomeScreen.tsx'
import MovieCard from './components/MovieCard.tsx'
import { useCategories } from './hooks/useCategories.ts'
import { useHighlights } from './hooks/useHighlights.ts'
import { useMovieDraw } from './hooks/useMovieDraw.ts'
import { getDataOrDefault } from './utils/asyncState.ts'
import { findSelectedCategory } from './utils/categories.ts'
import { getErrorMessage } from './utils/getErrorMessage.ts'
import { pickRandomItem } from './utils/random.ts'

function App(): ReactElement {
  const categoriesState = useCategories()
  const highlightsState = useHighlights()
  const { state: drawState, drawMovie } = useMovieDraw()
  const [selectedValue, setSelectedValue] = useState('')

  const categories = getDataOrDefault(categoriesState, [])
  const selectedCategory = findSelectedCategory(categories, selectedValue)

  function handleDraw(): void {
    if (selectedCategory) {
      drawMovie(selectedCategory)
    }
  }

  function handleSurprise(): void {
    const randomCategory = pickRandomItem(categories)
    if (randomCategory) {
      setSelectedValue(randomCategory.value)
      drawMovie(randomCategory)
    }
  }

  return (
    <main>
      <HomeScreen
        categories={categories}
        selectedCategory={selectedCategory}
        highlights={getDataOrDefault(highlightsState, [])}
        isLoadingCategories={categoriesState.status === 'loading'}
        isDrawing={drawState.status === 'loading'}
        errorMessage={getErrorMessage(categoriesState.status, drawState.status)}
        onCategoryChange={setSelectedValue}
        onDraw={handleDraw}
        onSurprise={handleSurprise}
      />
      {drawState.status === 'success' && (
        <section className="px-5 py-16">
          <MovieCard movie={drawState.data.movie} category={drawState.data.category} />
        </section>
      )}
    </main>
  )
}

export default App
