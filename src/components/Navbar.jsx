import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Navigation bar: Appointment, Login and Sign Up; shows Logout once signed in.
export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    // Clear all authentication data from storage before leaving the session.
    localStorage.removeItem('stayhealthy_user')
    localStorage.removeItem('stayhealthy_token')
    sessionStorage.clear()
    logout() // also resets the in-memory auth state
    navigate('/')
  }

  return (
    <header className="navbar">
      <Link to="/" className="brand">🏥 StayHealthy</Link>
      <nav aria-label="Main navigation">
        <Link to="/appointments">Appointments</Link>
        {!user && <Link to="/login">Login</Link>}
        {!user && <Link to="/signup">Sign Up</Link>}
        {user && <Link to="/profile">Profile</Link>}
        {user && (
          <button type="button" className="link-button" onClick={handleLogout}>
            Logout ({user.name})
          </button>
        )}
      </nav>
    </header>
  )
}
