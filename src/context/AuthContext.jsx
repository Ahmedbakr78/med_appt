import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('stayhealthy_user')) || null
    } catch {
      return null
    }
  })

  const login = useCallback((userData, token) => {
    localStorage.setItem('stayhealthy_user', JSON.stringify(userData))
    localStorage.setItem('stayhealthy_token', token || '')
    setUser(userData)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('stayhealthy_user')
    localStorage.removeItem('stayhealthy_token')
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
