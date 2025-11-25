import { useContext, useEffect, useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import ThemeContext from './context/ThemeContext'
import './App.css'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/users/123', label: 'User 123' },
  { to: '/exercises', label: 'Exercises' },
  { to: '/dashboard', label: 'Dashboard' },
]

const ThemeToolbar = () => (
  <div className="theme-toolbar">
    <p>Toolbar inherits the ThemeContext value.</p>
    <ThemeAwareButton />
  </div>
)

const ThemeDashboard = () => (
  <section className="theme-dashboard">
    <h2>Theme Context Playground</h2>
    <ThemeToolbar />
  </section>
)

const ThemeAwareButton = () => {
  const theme = useContext(ThemeContext)

  return (
    <button className={`theme-button ${theme}`}>
      Contextual button rendered with "{theme}" theme
    </button>
  )
}

function App() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    document.body.classList.toggle('theme-dark', theme === 'dark')
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }

  return (
    <ThemeContext.Provider value={theme}>
      <div className={`app-shell ${theme}`}>
        <header className="lab-header">
          <div>
            <h1>Lab 4 – React Intermediate Playground</h1>
            <p>
              Navigate between router demos, exercises, and the BlogDash capstone.
            </p>
          </div>
          <nav className="lab-nav">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="nav-link">
                {link.label}
              </Link>
            ))}
          </nav>
          <button className="theme-toggle" onClick={toggleTheme}>
            Switch to {theme === 'light' ? 'dark' : 'light'} mode
          </button>
          <p className="theme-hint">
            This button toggles ThemeContext, and the toolbar + button below consume it.
          </p>
        </header>
        <ThemeDashboard />
        <main className="lab-content">
          <Outlet />
        </main>
      </div>
    </ThemeContext.Provider>
  )
}

export default App
