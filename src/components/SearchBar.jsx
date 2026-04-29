import { useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [input, setInput] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const q = input.trim()
    if (!q) return
    onSearch(q)
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        aria-label="Buscar películas o series"
        placeholder="Buscar películas o series..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">Buscar</button>
    </form>
  )
}
