import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function Navbar() {
  const { user, setUser } = useContext(AuthContext) 
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:8080/api/auth/logout', { method: 'POST', credentials: 'include' })
      setUser(null) 
      navigate('/login')
    } catch (err) {
      console.error("Logout failed", err)
    }
  }

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-tight hover:text-blue-200 transition-colors">
          GigHub
        </Link>
        <div className="flex space-x-6 items-center font-semibold">
          <Link to="/" className="hover:text-blue-200 transition-colors">Find Jobs</Link>
          
          {user ? (
            <>
              {/* --- HERE IS THE NEW POST A JOB BUTTON --- */}
              <Link to="/create-job" className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded-full transition-colors mr-2">
                + Post a Job
              </Link>
              
              <span className="text-blue-200 border-l border-blue-400 pl-6">
                Hello, {user.name}!
              </span>
              <button onClick={handleLogout} className="bg-blue-700 hover:bg-blue-800 px-4 py-1 rounded-full transition-colors ml-4">
                Log Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-200 transition-colors">Log In</Link>
              <Link to="/register" className="bg-white text-blue-600 px-4 py-1 rounded-full hover:bg-blue-50 transition-colors">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}