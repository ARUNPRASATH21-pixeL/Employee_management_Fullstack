import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Layout({ children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isAdminOrHr = user?.role === 'ADMIN' || user?.role === 'HR'

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>EMS</h2>
        <NavLink to="/dashboard">Dashboard</NavLink>
        {isAdminOrHr && <NavLink to="/employees">Employees</NavLink>}
        {isAdminOrHr && <NavLink to="/departments">Departments</NavLink>}
        <NavLink to="/attendance">Attendance</NavLink>
        <NavLink to="/leaves">Leave Requests</NavLink>
        <NavLink to="/profile">My Profile</NavLink>
      </aside>
      <div className="main">
        <div className="topbar">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span className="avatar-dot">{user?.name ? user.name.charAt(0).toUpperCase() : 'U'}</span>
            <div>Welcome, <strong>{user?.name}</strong> ({user?.role})</div>
          </div>
          <button className="secondary" onClick={handleLogout}>Logout</button>
        </div>
        <div className="content">{children}</div>
      </div>
    </div>
  )
}
