import { useState, useEffect } from 'react';
import BookCard from '../components/BookCard';
import { CATEGORIES } from '../utils/constants';

const SubjectsPage = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [limit, setLimit] = useState(12);

  // ---------------- Fetch books by subject ----------------
  const fetchBooks = async (subject, limitCount = limit) => {
    if (!subject) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://openlibrary.org/subjects/${subject.toLowerCase()}.json?limit=${limitCount}`
      );
      const data = await res.json();

      const transformed = (data.works || []).map((work) => ({
        key: work.key,
        title: work.title,
        author_name: work.authors?.map(a => a.name),
        first_publish_year: work.first_publish_year,
        cover_id: work.cover_id
      }));

      setBooks(transformed);
    } catch (err) {
      console.error('Error fetching subject books:', err);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  // ---------------- Handle subject click ----------------
  const handleSubjectClick = (subject) => {
    setSelectedSubject(subject);
    setLimit(12); // reset pagination
    fetchBooks(subject, 12);
  };

  // ---------------- Load More ----------------
  const handleLoadMore = () => {
    const newLimit = limit + 12;
    setLimit(newLimit);
    fetchBooks(selectedSubject, newLimit);
  };

  return (
    <div className="page-container">
      <h1>Browse by Subject</h1>
      <p>Select a category to explore popular books</p>

      {/* Subjects Grid */}
      <div className="subjects-grid">
        {CATEGORIES.map((subject) => (
          <div
            key={subject}
            className={`subject-card ${selectedSubject === subject ? 'active' : ''}`}
            onClick={() => handleSubjectClick(subject)}
            role="button"
            aria-label={`Select ${subject} books`}
          >
            {subject}
          </div>
        ))}
      </div>

      {/* Books Section */}
      {selectedSubject && (
        <section style={{ marginTop: '3rem' }}>
          <h2>Books in {selectedSubject}</h2>

          {loading ? (
            <div className="loading">Loading books...</div>
          ) : books.length === 0 ? (
            <p style={{ textAlign: 'center', marginTop: '2rem' }}>
              No books found for this subject.
            </p>
          ) : (
            <>
              <div className="book-grid" style={{ marginTop: '1.5rem' }}>
                {books.map((book) => (
                  <BookCard key={book.key} book={book} />
                ))}
              </div>

              {/* Load More Button */}
              {books.length >= limit && (
                <button
                  className="btn-primary"
                  style={{ display: 'block', margin: '2rem auto' }}
                  onClick={handleLoadMore}
                >
                  Load More
                </button>
              )}
            </>
          )}
        </section>
      )}
    </div>
  );
};

export default SubjectsPage;
