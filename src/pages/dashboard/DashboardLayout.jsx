import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

const DashboardLayout = () => {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="dashboard-layout">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">BlogDash</p>
          <h2>Posts overview</h2>
        </div>
        <nav>
          <Link to="/dashboard">Feed</Link>
          <Link to="/dashboard/post/1">Sample post</Link>
        </nav>
        <button className="pill" onClick={handleLogout}>
          Log out
        </button>
      </header>
      <Outlet />
    </div>
  )
}

export default DashboardLayout


