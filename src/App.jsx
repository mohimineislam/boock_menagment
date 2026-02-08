import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import SearchPage from './pages/SearchPage'
import SubjectsPage from './pages/SubjectsPage'
import BookDetailsPage from './pages/BookDetailsPage'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/books" replace />} />
          <Route path="/books" element={<SearchPage />} />
          <Route path="/subjects" element={<SubjectsPage />} />
          <Route path="/book/:id" element={<BookDetailsPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
