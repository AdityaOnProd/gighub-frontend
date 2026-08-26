import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-tight hover:text-blue-200 transition-colors">
          GigHub
        </Link>
        <div className="flex space-x-6 font-semibold">
          <Link to="/" className="hover:text-blue-200 transition-colors">Find Jobs</Link>
          <Link to="/login" className="hover:text-blue-200 transition-colors">Log In</Link>
          <Link to="/register" className="bg-white text-blue-600 px-4 py-1 rounded-full hover:bg-blue-50 transition-colors">
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  )
}