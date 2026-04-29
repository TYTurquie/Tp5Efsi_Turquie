import MovieCard from './MovieCard'

export default function MovieList({ movies, onSelect }) {
  if (!movies || movies.length === 0) return null

  return (
    <div className="movie-list">
      {movies.map((m) => (
        <MovieCard key={m.imdbID} movie={m} onSelect={onSelect} />
      ))}
    </div>
  )
}
