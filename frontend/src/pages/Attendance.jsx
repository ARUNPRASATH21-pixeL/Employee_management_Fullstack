import React, { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { useAuth } from '../context/AuthContext'
import { markAttendance, getAllAttendance, getAttendanceByEmployee } from '../api/attendance'
import { getEmployees, getMyProfile } from '../api/employees'

const STATUSES = ['PRESENT', 'ABSENT', 'HALF_DAY', 'ON_LEAVE']

export default function Attendance() {
  const { user } = useAuth()
  const isAdminOrHr = user?.role === 'ADMIN' || user?.role === 'HR'
  const [records, setRecords] = useState([])
  const [employees, setEmployees] = useState([])
  const [myEmployeeId, setMyEmployeeId] = useState(null)
  const [form, setForm] = useState({ employeeId: '', status: 'PRESENT', remarks: '' })
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const loadAll = () => {
    if (isAdminOrHr) {
      getAllAttendance().then((res) => setRecords(res.data)).catch(() => {})
      getEmployees().then((res) => setEmployees(res.data)).catch(() => {})
    } else {
      getMyProfile().then((res) => {
        setMyEmployeeId(res.data.id)
        setForm((f) => ({ ...f, employeeId: res.data.id }))
        getAttendanceByEmployee(res.data.id).then((r) => setRecords(r.data)).catch(() => {})
      }).catch(() => {})
    }
  }

  useEffect(() => { loadAll() }, [isAdminOrHr])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(''); setMessage('')
    try {
      await markAttendance({ ...form, date: new Date().toISOString().slice(0, 10) })
      setMessage('Attendance marked successfully')
      loadAll()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to mark attendance')
    }
  }

  return (
    <Layout>
      <h1 style={{ marginTop: 0 }}>Attendance</h1>

      <div className="card" style={{ maxWidth: 480 }}>
        <h3 style={{ marginTop: 0 }}>Mark Today's Attendance</h3>
        {error && <div className="error-text">{error}</div>}
        {message && <p style={{ color: '#16a34a', fontSize: 13 }}>{message}</p>}
        <form onSubmit={handleSubmit}>
          {isAdminOrHr && (
            <>
              <label>Employee</label>
              <select required value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: e.target.value })}>
                <option value="">-- Select --</option>
                {employees.map((emp) => <option key={emp.id} value={emp.id}>{emp.name}</option>)}
              </select>
            </>
          )}
          <label>Status</label>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <label>Remarks</label>
          <input value={form.remarks} onChange={(e) => setForm({ ...form, remarks: e.target.value })} />
          <button type="submit">Mark Attendance</button>
        </form>
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>{isAdminOrHr ? 'All Attendance Records' : 'My Attendance History'}</h3>
        <table>
          <thead>
            <tr><th>Employee</th><th>Date</th><th>Status</th><th>Remarks</th></tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r.id}>
                <td>{r.employeeName}</td>
                <td>{r.date}</td>
                <td><span className={`badge ${r.status}`}>{r.status}</span></td>
                <td>{r.remarks || '-'}</td>
              </tr>
            ))}
            {records.length === 0 && <tr><td colSpan={4}>No records found.</td></tr>}
          </tbody>
        </table>
      </div>
    </Layout>
  )
}
