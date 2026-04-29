import { useState } from 'react'
import './App.css'
import SearchBar from './components/SearchBar'
import MovieList from './components/MovieList'
import MovieDetail from './components/MovieDetail'
import Loader from './components/Loader'
import ErrorMessage from './components/ErrorMessage'
import { searchMovies } from './services/omdb'

function App() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [noResults, setNoResults] = useState(false)
  const [selectedId, setSelectedId] = useState(null)

  async function handleSearch(q) {
    setLoading(true)
    setError(null)
    setNoResults(false)
    setMovies([])
    try {
      const res = await searchMovies(q)
      if (res && res.Response === 'True') {
        setMovies(res.Search || [])
      } else {
        setNoResults(true)
      }
    } catch (e) {
      setError('Error al consultar la API')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="brand">MiBuscador<span className="brand-accent">IMDb</span></div>
        <SearchBar onSearch={handleSearch} />
      </header>

      <main className="app-main">
        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && noResults && (
          <div className="no-results">No se encontraron resultados.</div>
        )}

        {!loading && !error && movies.length > 0 && (
          <MovieList movies={movies} onSelect={setSelectedId} />
        )}
      </main>

      {selectedId && (
        <MovieDetail imdbID={selectedId} onClose={() => setSelectedId(null)} />
      )}
    </div>
  )
}

export default App
