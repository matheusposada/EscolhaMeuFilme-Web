import { useState, type ReactElement } from 'react'
import HomeScreen from './components/HomeScreen.tsx'
import MovieScreen from './components/MovieScreen.tsx'
import StreamingDialog from './components/StreamingDialog.tsx'
import StreamingFilterButton from './components/StreamingFilterButton.tsx'
import StreamingFilterSummary from './components/StreamingFilterSummary.tsx'
import { useCategories } from './hooks/useCategories.ts'
import { useHighlights } from './hooks/useHighlights.ts'
import { useMovieDraw } from './hooks/useMovieDraw.ts'
import { useStreamingFilter } from './hooks/useStreamingFilter.ts'
import type { Category } from './types/category.ts'
import { getDataOrDefault } from './utils/asyncState.ts'
import { findSelectedCategory } from './utils/categories.ts'
import { getErrorMessage } from './utils/getErrorMessage.ts'
import { pickRandomItem } from './utils/random.ts'

function App(): ReactElement {
  const categoriesState = useCategories()
  const highlightsState = useHighlights()
  const streamingFilter = useStreamingFilter()
  const { state: drawState, latestResult, drawMovie } = useMovieDraw()
  const [selectedValue, setSelectedValue] = useState('')

  const categories = getDataOrDefault(categoriesState, [])
  const selectedCategory = findSelectedCategory(categories, selectedValue)
  const hasStreamingFilter = streamingFilter.services.length > 0
  const isDrawing = drawState.status === 'loading'
  const errorMessage = getErrorMessage(categoriesState.status, drawState)

  function drawCategory(category: Category): void {
    setSelectedValue(category.value)
    drawMovie(category, streamingFilter.selectedIds)
  }

  function handleDraw(): void {
    if (selectedCategory && !isDrawing) {
      drawMovie(selectedCategory, streamingFilter.selectedIds)
    }
  }

  function handleSurprise(): void {
    const randomCategory = pickRandomItem(categories)
    if (randomCategory && !isDrawing) {
      drawCategory(randomCategory)
    }
  }

  const streamingFilterButton = hasStreamingFilter && (
    <StreamingFilterButton selectedCount={streamingFilter.selectedIds.length} onOpen={streamingFilter.openDialog} />
  )
  const streamingSummary = hasStreamingFilter && (
    <StreamingFilterSummary selectedServices={streamingFilter.selectedServices} onOpen={streamingFilter.openDialog} />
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
          headerAction={streamingFilterButton}
          streamingSummary={streamingSummary}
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
          headerAction={streamingFilterButton}
          streamingSummary={streamingSummary}
          onCategoryChange={setSelectedValue}
          onDraw={handleDraw}
          onSurprise={handleSurprise}
        />
      )}
      <StreamingDialog
        isOpen={streamingFilter.isDialogOpen}
        services={streamingFilter.services}
        selectedIds={streamingFilter.selectedIds}
        onToggle={streamingFilter.toggleService}
        onClear={streamingFilter.clearSelection}
        onClose={streamingFilter.closeDialog}
      />
    </main>
  )
}

export default App
