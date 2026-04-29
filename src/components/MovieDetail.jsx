import { useEffect, useState } from 'react'
import { fetchMovieById } from '../services/omdb'
import placeholder from '../assets/placeholder'
import Loader from './Loader'
import ErrorMessage from './ErrorMessage'

export default function MovieDetail({ imdbID, onClose }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!imdbID) return
    let mounted = true
    setLoading(true)
    setError(null)
    fetchMovieById(imdbID)
      .then((res) => {
        if (!mounted) return
        if (res && res.Response === 'True') setData(res)
        else setError(res.Error || 'No se pudo obtener detalle')
      })
      .catch(() => setError('Error de red'))
      .finally(() => mounted && setLoading(false))

    return () => {
      mounted = false
    }
  }, [imdbID])

  if (!imdbID) return null
  if (loading) return (
    <div className="detail-overlay">
      <div className="detail-panel"><Loader /></div>
    </div>
  )
  if (error) return (
    <div className="detail-overlay">
      <div className="detail-panel"><ErrorMessage message={error} /><button onClick={onClose}>Cerrar</button></div>
    </div>
  )
  if (!data) return null

  const poster = data.Poster && data.Poster !== 'N/A' ? data.Poster : placeholder

  return (
    <div className="detail-overlay" onClick={onClose}>
      <div className="detail-panel" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <div className="detail-grid">
          <div className="detail-poster">
            <img src={poster} alt={`${data.Title} poster`} />
          </div>
          <div className="detail-info">
            <h2>{data.Title || 'Título desconocido'}</h2>
            <p className="sub">{data.Year || '—'} · {data.Runtime || '—'} · {data.Genre || '—'}</p>
            <p><strong>Director:</strong> {data.Director || '—'}</p>
            <p><strong>Actores:</strong> {data.Actors || '—'}</p>
            <p><strong>Idioma:</strong> {data.Language || '—'}</p>
            <p><strong>País:</strong> {data.Country || '—'}</p>
            <p><strong>IMDb:</strong> {data.imdbRating && data.imdbRating !== 'N/A' ? data.imdbRating : '—'}</p>
            <h3>Sinopsis</h3>
            <p>{data.Plot && data.Plot !== 'N/A' ? data.Plot : 'Sin sinopsis disponible.'}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
