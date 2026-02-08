import { useState, useEffect, useCallback } from 'react'
import { Search, X, History } from 'lucide-react'
import BookCard from '../components/BookCard'
import { CATEGORIES } from '../utils/constants'

const DEFAULT_PARAMS = {
  title: '',
  author: '',
  subject: '',
  limit: 10
}

const SearchPage = () => {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [params, setParams] = useState(DEFAULT_PARAMS)
  const [history, setHistory] = useState([])

  /* ---------------- Fetch Books ---------------- */
  const fetchBooks = useCallback(async (customParams = params) => {
    setLoading(true)
    setError('')
    try {
      const query = new URLSearchParams()

      if (customParams.title) query.append('title', customParams.title)
      if (customParams.author) query.append('author', customParams.author)
      if (customParams.subject) query.append('subject', customParams.subject)

      query.append('limit', customParams.limit)

      const res = await fetch(
        `https://openlibrary.org/search.json?${query.toString()}`
      )
      if (!res.ok) throw new Error('Failed to fetch')

      const data = await res.json()
      setBooks(data.docs || [])

      // Save search history
      if (customParams.title || customParams.author) {
        const newHistory = [
          `${customParams.title} ${customParams.author}`.trim(),
          ...history.filter(h => h !== customParams.title)
        ].slice(0, 5)

        setHistory(newHistory)
        localStorage.setItem('search-history', JSON.stringify(newHistory))
      }
    } catch (err) {
      setError('Something went wrong while searching books.')
      setBooks([])
    } finally {
      setLoading(false)
    }
  }, [params, history])

  /* ---------------- Initial Load ---------------- */
  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem('search-history')) || []
    setHistory(savedHistory)

    fetchBooks({ ...DEFAULT_PARAMS, title: 'random' })
  }, [])

  /* ---------------- Debounced Auto Search ---------------- */
  useEffect(() => {
    const timer = setTimeout(() => {
      if (params.title || params.author || params.subject) {
        fetchBooks()
      }
    }, 600)

    return () => clearTimeout(timer)
  }, [params])

  /* ---------------- Handlers ---------------- */
  const handleClear = () => {
    setParams(DEFAULT_PARAMS)
    fetchBooks({ ...DEFAULT_PARAMS, title: 'random' })
  }

  return (
    <div className="page-container">
      <h1>Search Books</h1>
      <p>Discover millions of books from Open Library</p>

      {/* -------- Search Section -------- */}
      <section className="search-section">
        <div className="search-grid">
          <div className="input-group">
            <label>Book Title</label>
            <input
              type="text"
              placeholder="Search by title..."
              value={params.title}
              onChange={(e) =>
                setParams({ ...params, title: e.target.value })
              }
            />
          </div>

          <div className="input-group">
            <label>Author Name</label>
            <input
              type="text"
              placeholder="Search by author..."
              value={params.author}
              onChange={(e) =>
                setParams({ ...params, author: e.target.value })
              }
            />
          </div>

          <div className="input-group">
            <label>Subject</label>
            <select
              value={params.subject}
              onChange={(e) =>
                setParams({ ...params, subject: e.target.value })
              }
            >
              <option value="">Select Subject</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label>Page Size</label>
            <select
              value={params.limit}
              onChange={(e) =>
                setParams({ ...params, limit: Number(e.target.value) })
              }
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={30}>30</option>
            </select>
          </div>
        </div>

        <div className="button-group">
          <button className="btn-primary" disabled={loading}>
            <Search size={18} /> Search
          </button>

          <button className="btn-secondary" onClick={handleClear}>
            <X size={18} /> Clear
          </button>
        </div>
      </section>

      {/* -------- Search History -------- */}
      {history.length > 0 && (
        <div className="search-history">
          <History size={16} />
          {history.map((h, i) => (
            <button
              key={i}
              onClick={() => setParams({ ...params, title: h })}
            >
              {h}
            </button>
          ))}
        </div>
      )}

      {/* -------- Results -------- */}
      {loading && <div className="loading">Searching books…</div>}
      {error && <div className="loading">{error}</div>}

      {!loading && !error && (
        <div className="book-grid">
          {books.map((book) => (
            <BookCard key={book.key} book={book} />
          ))}

          {books.length === 0 && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center' }}>
              No books found. Try another search.
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default SearchPage
