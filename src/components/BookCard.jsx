import React, { memo, useState } from 'react';
import { Link } from 'react-router-dom';

function resolveCover(book) {
  if (book.cover_id) {
    return `https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg`;
  }
  if (book.cover_i) {
    return `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
  }
  return 'https://via.placeholder.com/200x300?text=No+Cover';
}

const BookCard = memo(function BookCard({ book }) {
  const [favorite, setFavorite] = useState(false);

  const coverUrl = resolveCover(book);
  const workId = book.key?.split('/').pop();

  const authors =
    book.author_name?.join(', ') ||
    book.authors?.map(a => a.name).join(', ') ||
    'Unknown Author';

  return (
    <article className="book-card" aria-label={`Book: ${book.title}`}>
      <img
        src={coverUrl}
        alt={`Cover of ${book.title}`}
        className="book-cover"
        onError={(e) => {
          e.currentTarget.src =
            'https://via.placeholder.com/200x300?text=No+Cover';
        }}
      />

      <div className="book-info">
        <div className="book-header">
          <h3 className="book-title">{book.title}</h3>

          <button
            className={`fav-btn ${favorite ? 'active' : ''}`}
            onClick={() => setFavorite(!favorite)}
            aria-label="Add to favorite"
            title="Add to favorite"
          >
            {favorite ? '★' : '☆'}
          </button>
        </div>

        <p className="book-authors">{authors}</p>

        <p className="book-year">
          Published: <strong>{book.first_publish_year || 'N/A'}</strong>
        </p>

        {book.subjects && (
          <div className="subject-tags">
            {book.subjects.slice(0, 3).map((s) => (
              <span key={s} className="tag">{s}</span>
            ))}
          </div>
        )}

        {workId && (
          <Link to={`/book/${workId}`} className="view-details">
            View Details →
          </Link>
        )}
      </div>
    </article>
  );
});

export default BookCard;
