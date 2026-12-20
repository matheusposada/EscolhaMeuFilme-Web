import { useState, type ReactElement } from 'react'
import Background from './components/Background.tsx'
import DrawForm from './components/DrawForm.tsx'
import ErrorMessage from './components/ErrorMessage.tsx'
import Header from './components/Header.tsx'
import MovieCard from './components/MovieCard.tsx'
import { useCategories } from './hooks/useCategories.ts'
import { useMovieDraw } from './hooks/useMovieDraw.ts'
import { findSelectedCategory } from './utils/categories.ts'
import { getErrorMessage } from './utils/getErrorMessage.ts'

function App(): ReactElement {
  const categoriesState = useCategories()
  const { state: drawState, drawMovie } = useMovieDraw()
  const [selectedValue, setSelectedValue] = useState('')

  const categories = categoriesState.status === 'success' ? categoriesState.data : []
  const selectedCategory = findSelectedCategory(categories, selectedValue)
  const errorMessage = getErrorMessage(categoriesState.status, drawState.status)

  function handleDraw(): void {
    if (selectedCategory) {
      drawMovie(selectedCategory)
    }
  }

  return (
    <>
      <Background />
      <main className="mx-auto flex min-h-screen w-full max-w-225 flex-col justify-center px-5 py-10">
        <Header />
        <DrawForm
          categories={categories}
          selectedValue={selectedCategory?.value ?? ''}
          isLoadingCategories={categoriesState.status === 'loading'}
          isDrawing={drawState.status === 'loading'}
          onCategoryChange={setSelectedValue}
          onSubmit={handleDraw}
        />
        {errorMessage && <ErrorMessage message={errorMessage} />}
        {drawState.status === 'success' && (
          <MovieCard movie={drawState.data.movie} category={drawState.data.category} />
        )}
      </main>
    </>
  )
}

export default App
