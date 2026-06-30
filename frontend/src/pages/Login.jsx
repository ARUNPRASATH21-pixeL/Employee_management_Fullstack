import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Employee Management System</h2>
        <p style={{ color: '#6b7280', marginTop: -8, fontSize: 14 }}>Sign in to your account</p>
        {error && <div className="error-text">{error}</div>}
        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" disabled={loading} style={{ width: '100%' }}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
        <p style={{ fontSize: 13, marginTop: 16, textAlign: 'center' }}>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
        <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 4 }}>
          Default admin: admin@ems.com / Admin@123
        </p>
      </form>
    </div>
  )
}
