import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getDepartments } from '../api/departments'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '', email: '', password: '', role: 'EMPLOYEE',
    phone: '', designation: '', salary: '', departmentId: ''
  })
  const [departments, setDepartments] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    getDepartments().then((res) => setDepartments(res.data)).catch(() => setDepartments([]))
  }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const payload = {
        ...form,
        salary: form.salary ? Number(form.salary) : null,
        departmentId: form.departmentId ? Number(form.departmentId) : null,
      }
      await register(payload)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={handleSubmit} style={{ width: 440 }}>
        <h2>Create Account</h2>
        {error && <div className="error-text">{error}</div>}
        <label>Full Name</label>
        <input name="name" value={form.name} onChange={handleChange} required />
        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} required />
        <label>Password</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} required minLength={6} />
        <label>Role</label>
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="EMPLOYEE">Employee</option>
          <option value="HR">HR</option>
          <option value="ADMIN">Admin</option>
        </select>
        <label>Phone</label>
        <input name="phone" value={form.phone} onChange={handleChange} />
        <label>Designation</label>
        <input name="designation" value={form.designation} onChange={handleChange} />
        <label>Salary</label>
        <input type="number" name="salary" value={form.salary} onChange={handleChange} />
        <label>Department</label>
        <select name="departmentId" value={form.departmentId} onChange={handleChange}>
          <option value="">-- None --</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>
        <button type="submit" disabled={loading} style={{ width: '100%' }}>
          {loading ? 'Creating...' : 'Register'}
        </button>
        <p style={{ fontSize: 13, marginTop: 16, textAlign: 'center' }}>
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </form>
    </div>
  )
}
