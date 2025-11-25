import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const Home = () => {
  const usernameRef = useRef(null)
  const [credentials, setCredentials] = useState({ username: '', password: '' })
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    usernameRef.current?.focus()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setCredentials((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    login()
    navigate('/dashboard')
  }

  return (
    <section className="page-card">
      <h2>Welcome to BlogDash</h2>
      <p>
        This Home route doubles as the login page for the capstone. Submit the
        form to authenticate and unlock the protected dashboard.
      </p>

      <form className="stacked-form" onSubmit={handleSubmit}>
        <label htmlFor="login-username">Username</label>
        <input
          id="login-username"
          name="username"
          ref={usernameRef}
          value={credentials.username}
          onChange={handleChange}
          placeholder="duy.tran"
          required
        />

        <label htmlFor="login-password">Password</label>
        <input
          id="login-password"
          name="password"
          type="password"
          value={credentials.password}
          onChange={handleChange}
          placeholder="••••••••"
          required
        />

        <button type="submit">Log in</button>
      </form>

      <p className="hint">
        Authenticated? {isAuthenticated ? 'Yes ✅' : 'Nope ❌'}
      </p>

      <div className="button-row">
        <Link to="/about" className="pill">
          Visit the About route
        </Link>
        <Link to="/exercises" className="pill">
          Jump to exercises
        </Link>
      </div>
    </section>
  )
}

export default Home


