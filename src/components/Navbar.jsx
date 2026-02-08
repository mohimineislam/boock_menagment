import { Link, NavLink } from 'react-router-dom'
import { BookOpen, Moon, Sun, Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'

function Navbar() {
  const [dark, setDark] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('dark', dark)
  }, [dark])

  return (
    <nav className="navbar">
      {/* Brand */}
      <div className="navbar-brand">
        <Link to="/books" className="logo">
          <BookOpen size={24} />
          <span>BookLab</span>
        </Link>
      </div>

      {/* Desktop Links */}
      <div className="navbar-links">
        <NavLink to="/books" className={({ isActive }) => isActive ? 'active' : ''}>
          Search
        </NavLink>
        <NavLink to="/subjects" className={({ isActive }) => isActive ? 'active' : ''}>
          Subjects
        </NavLink>
      </div>

      {/* Actions */}
      <div className="navbar-actions">
        <button
          className="theme-toggle"
          onClick={() => setDark(!dark)}
          aria-label="Toggle theme"
          title="Toggle theme"
        >
          {dark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="mobile-menu">
          <NavLink to="/books" onClick={() => setOpen(false)}>
            Search
          </NavLink>
          <NavLink to="/subjects" onClick={() => setOpen(false)}>
            Subjects
          </NavLink>
        </div>
      )}
    </nav>
  )
}

export default Navbar
