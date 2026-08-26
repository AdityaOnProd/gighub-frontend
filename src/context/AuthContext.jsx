import { createContext, useState, useEffect } from 'react'

// 1. Create the Context
export const AuthContext = createContext()

// 2. Create a Provider to wrap our app
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  // We move the fetch logic here so any component can trigger it
  const checkAuth = async () => {
    try {
      const res = await fetch('http://localhost:8080/api/auth/me', { credentials: 'include' })
      if (res.ok) {
        const data = await res.json()
        setUser(data)
      } else {
        setUser(null)
      }
    } catch (err) {
      setUser(null)
    }
  }

  // Run once on app load
  useEffect(() => {
    checkAuth()
  }, [])

  return (
    <AuthContext.Provider value={{ user, setUser, checkAuth }}>
      {children}
    </AuthContext.Provider>
  )
}