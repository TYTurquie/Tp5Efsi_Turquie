export default function Loader() {
  return (
    <div className="loader" aria-live="polite" aria-busy="true">
      <div className="spinner" />
      <span>Cargando...</span>
    </div>
  )
}
