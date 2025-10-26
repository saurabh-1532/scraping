import '../styles/SearchBar.css'

export default function SearchBar({ username, setUsername, onSubmit, loading, error }) {
  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <div className="search-section">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="input-wrapper">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter CodeChef username..."
            className="search-input"
            disabled={loading}
          />
          <button type="submit" className="search-btn" disabled={loading}>
            {loading ? 'Scraping...' : 'Search'}
          </button>
        </div>
      </form>
      {error && <div className="error-message">{error}</div>}
    </div>
  )
}

