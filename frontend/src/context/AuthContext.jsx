import React, { createContext, useContext, useEffect, useState } from 'react'
import { loginRequest, registerRequest } from '../api/auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('ems_user')
    if (stored) setUser(JSON.parse(stored))
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const res = await loginRequest({ email, password })
    const data = res.data
    localStorage.setItem('ems_token', data.token)
    localStorage.setItem('ems_user', JSON.stringify(data))
    setUser(data)
    return data
  }

  const register = async (payload) => {
    const res = await registerRequest(payload)
    const data = res.data
    localStorage.setItem('ems_token', data.token)
    localStorage.setItem('ems_user', JSON.stringify(data))
    setUser(data)
    return data
  }

  const logout = () => {
    localStorage.removeItem('ems_token')
    localStorage.removeItem('ems_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
