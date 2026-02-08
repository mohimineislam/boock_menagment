import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Star } from 'lucide-react'

const BookDetailsPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [book, setBook] = useState(null)
  const [authors, setAuthors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [favorite, setFavorite] = useState(false)

  useEffect(() => {
    const fetchBookDetails = async () => {
      try {
        setLoading(true)

        // 1️⃣ Fetch book work details
        const res = await fetch(`https://openlibrary.org/works/${id}.json`)
        if (!res.ok) throw new Error('Failed')
        const data = await res.json()
        setBook(data)

        // 2️⃣ Fetch authors (if available)
        if (data.authors) {
          const authorRequests = data.authors.map(a =>
            fetch(`https://openlibrary.org${a.author.key}.json`).then(r => r.json())
          )
          const authorData = await Promise.all(authorRequests)
          setAuthors(authorData.map(a => a.name))
        }
      } catch (err) {
        console.error(err)
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    if (id) fetchBookDetails()
  }, [id])

  if (loading) return <div className="loading">Loading book details…</div>
  if (error || !book) return <div className="loading">Book not found.</div>

  const coverUrl = book.covers
    ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`
    : 'https://via.placeholder.com/350x500?text=No+Cover'

  return (
    <div className="page-container">
      {/* Back button */}
      <button
        className="btn-secondary"
        onClick={() => navigate(-1)}
        style={{ marginBottom: '2rem', display: 'flex', gap: '0.5rem' }}
      >
        <ArrowLeft size={18} /> Back to Results
      </button>

      <div className="details-grid">
        {/* Cover */}
        <div className="details-image-container">
          <img
            src={coverUrl}
            alt={`Cover of ${book.title}`}
            className="details-cover"
            onError={(e) =>
              (e.currentTarget.src =
                'https://via.placeholder.com/350x500?text=No+Cover')
            }
          />
        </div>

        {/* Info */}
        <div className="details-info">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <h1>{book.title}</h1>

            <button
              className={`fav-btn ${favorite ? 'active' : ''}`}
              onClick={() => setFavorite(!favorite)}
              title="Add to favorite"
            >
              <Star fill={favorite ? 'gold' : 'none'} />
            </button>
          </div>

          {/* Authors */}
          <p>
            <strong>Author(s):</strong>{' '}
            {authors.length ? authors.join(', ') : 'Unknown'}
          </p>

          {/* Description */}
          <div className="detail-item">
            <span className="child-label">Description</span>
            <p>
              {typeof book.description === 'string'
                ? book.description
                : book.description?.value || 'No description available.'}
            </p>
          </div>

          {/* Subjects */}
          <div className="detail-item">
            <span className="child-label">Subjects / Genres</span>
            <p>{book.subjects ? book.subjects.slice(0, 10).join(', ') : 'N/A'}</p>
          </div>

          {/* Extra Info */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="detail-item">
              <span className="child-label">First Published</span>
              <p>{book.first_publish_date || 'N/A'}</p>
            </div>

            <div className="detail-item">
              <span className="child-label">Number of Pages</span>
              <p>{book.number_of_pages || 'N/A'}</p>
            </div>
          </div>

          <div className="detail-item">
            <span className="child-label">Open Library Work ID</span>
            <p>{id}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookDetailsPage
