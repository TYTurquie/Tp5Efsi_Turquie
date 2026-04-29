export default function ErrorMessage({ message }) {
  return (
    <div className="error-message" role="alert">
      {message || 'Ocurrió un error. Intente nuevamente.'}
    </div>
  )
}
