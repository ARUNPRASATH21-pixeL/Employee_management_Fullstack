import React, { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { useAuth } from '../context/AuthContext'
import { getEmployees } from '../api/employees'
import { getDepartments } from '../api/departments'
import { getPendingLeaves } from '../api/leaves'

export default function Dashboard() {
  const { user } = useAuth()
  const isAdminOrHr = user?.role === 'ADMIN' || user?.role === 'HR'
  const [stats, setStats] = useState({ employees: 0, departments: 0, pendingLeaves: 0 })

  useEffect(() => {
    if (!isAdminOrHr) return
    Promise.all([getEmployees(), getDepartments(), getPendingLeaves()])
      .then(([e, d, l]) => {
        setStats({ employees: e.data.length, departments: d.data.length, pendingLeaves: l.data.length })
      })
      .catch(() => {})
  }, [isAdminOrHr])

  return (
    <Layout>
      <h1 style={{ marginTop: 0 }}>Dashboard</h1>
      {isAdminOrHr ? (
        <div className="grid grid-4">
          <div className="card stat-card">
            <h3>Total Employees</h3>
            <p>{stats.employees}</p>
          </div>
          <div className="card stat-card">
            <h3>Departments</h3>
            <p>{stats.departments}</p>
          </div>
          <div className="card stat-card">
            <h3>Pending Leave Requests</h3>
            <p>{stats.pendingLeaves}</p>
          </div>
          <div className="card stat-card">
            <h3>Your Role</h3>
            <p style={{ fontSize: 18 }}>{user?.role}</p>
          </div>
        </div>
      ) : (
        <div className="card">
          <p>Welcome to the Employee Management System, {user?.name}.</p>
          <p>Use the sidebar to mark your attendance, apply for leave, or view your profile.</p>
        </div>
      )}
    </Layout>
  )
}
