import { useState, type ReactElement } from 'react'
import HomeScreen from './components/HomeScreen.tsx'
import MovieScreen from './components/MovieScreen.tsx'
import StreamingFilter from './components/StreamingFilter.tsx'
import { STREAMINGS_STORAGE_KEY } from './constants/storage.ts'
import { useCategories } from './hooks/useCategories.ts'
import { useHighlights } from './hooks/useHighlights.ts'
import { useMovieDraw } from './hooks/useMovieDraw.ts'
import { useStoredState } from './hooks/useStoredState.ts'
import { useStreamingServices } from './hooks/useStreamingServices.ts'
import type { Category } from './types/category.ts'
import { toggleItem } from './utils/arrays.ts'
import { getDataOrDefault } from './utils/asyncState.ts'
import { findSelectedCategory } from './utils/categories.ts'
import { getErrorMessage } from './utils/getErrorMessage.ts'
import { pickRandomItem } from './utils/random.ts'
import { keepAvailableStreamingIds } from './utils/streaming.ts'
import { isFiniteNumberArray } from './utils/typeGuards.ts'

const NO_STREAMINGS: number[] = []

function App(): ReactElement {
  const categoriesState = useCategories()
  const highlightsState = useHighlights()
  const streamingServicesState = useStreamingServices()
  const { state: drawState, latestResult, drawMovie } = useMovieDraw()
  const [selectedValue, setSelectedValue] = useState('')
  const [storedStreamingIds, setStoredStreamingIds] = useStoredState(
    STREAMINGS_STORAGE_KEY,
    isFiniteNumberArray,
    NO_STREAMINGS,
  )

  const categories = getDataOrDefault(categoriesState, [])
  const selectedCategory = findSelectedCategory(categories, selectedValue)
  const streamingServices = getDataOrDefault(streamingServicesState, [])
  const selectedStreamingIds = keepAvailableStreamingIds(storedStreamingIds, streamingServices)
  const isDrawing = drawState.status === 'loading'
  const errorMessage = getErrorMessage(categoriesState.status, drawState)

  function drawCategory(category: Category): void {
    setSelectedValue(category.value)
    drawMovie(category, selectedStreamingIds)
  }

  function handleDraw(): void {
    if (selectedCategory && !isDrawing) {
      drawMovie(selectedCategory, selectedStreamingIds)
    }
  }

  function handleSurprise(): void {
    const randomCategory = pickRandomItem(categories)
    if (randomCategory && !isDrawing) {
      drawCategory(randomCategory)
    }
  }

  function handleStreamingToggle(serviceId: number): void {
    setStoredStreamingIds(toggleItem(selectedStreamingIds, serviceId))
  }

  function handleStreamingClear(): void {
    setStoredStreamingIds(NO_STREAMINGS)
  }

  const streamingFilter = streamingServices.length > 0 && (
    <StreamingFilter
      services={streamingServices}
      selectedIds={selectedStreamingIds}
      onToggle={handleStreamingToggle}
      onClear={handleStreamingClear}
    />
  )

  return (
    <main>
      {latestResult ? (
        <MovieScreen
          result={latestResult}
          categories={categories}
          selectedCategory={selectedCategory}
          isDrawing={isDrawing}
          errorMessage={errorMessage}
          headerAction={streamingFilter}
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
          headerAction={streamingFilter}
          onCategoryChange={setSelectedValue}
          onDraw={handleDraw}
          onSurprise={handleSurprise}
        />
      )}
    </main>
  )
}

export default App
