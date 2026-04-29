import placeholder from '../assets/placeholder'

export default function MovieCard({ movie, onSelect }) {
  const { Title, Year, Type, Poster, imdbID } = movie
  const posterSrc = Poster && Poster !== 'N/A' ? Poster : placeholder

  return (
    <div className="movie-card" onClick={() => onSelect(imdbID)} role="button" tabIndex={0}>
      <div className="poster-wrap">
        <img src={posterSrc} alt={`${Title} poster`} />
      </div>
      <div className="movie-info">
        <h3>{Title || 'Título desconocido'}</h3>
        <p className="meta">{Year || '—'} · {Type || '—'}</p>
      </div>
    </div>
  )
}
