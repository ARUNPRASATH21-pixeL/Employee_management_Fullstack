import React, { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { useAuth } from '../context/AuthContext'
import { applyLeave, getMyLeaves, getAllLeaves, updateLeaveStatus } from '../api/leaves'
import { getMyProfile } from '../api/employees'

export default function Leaves() {
  const { user } = useAuth()
  const isAdminOrHr = user?.role === 'ADMIN' || user?.role === 'HR'
  const [leaves, setLeaves] = useState([])
  const [myEmployeeId, setMyEmployeeId] = useState(null)
  const [form, setForm] = useState({ fromDate: '', toDate: '', reason: '' })
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const load = () => {
    if (isAdminOrHr) {
      getAllLeaves().then((res) => setLeaves(res.data)).catch(() => {})
    } else {
      getMyProfile().then((res) => {
        setMyEmployeeId(res.data.id)
        getMyLeaves(res.data.id).then((r) => setLeaves(r.data)).catch(() => {})
      }).catch(() => {})
    }
  }

  useEffect(() => { load() }, [isAdminOrHr])

  const handleApply = async (e) => {
    e.preventDefault()
    setError(''); setMessage('')
    try {
      await applyLeave({ ...form, employeeId: myEmployeeId })
      setMessage('Leave request submitted')
      setForm({ fromDate: '', toDate: '', reason: '' })
      load()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to apply for leave')
    }
  }

  const handleAction = async (id, status) => {
    await updateLeaveStatus(id, { status, adminRemarks: status === 'APPROVED' ? 'Approved' : 'Rejected' })
    load()
  }

  return (
    <Layout>
      <h1 style={{ marginTop: 0 }}>Leave Requests</h1>

      {!isAdminOrHr && (
        <div className="card" style={{ maxWidth: 480 }}>
          <h3 style={{ marginTop: 0 }}>Apply for Leave</h3>
          {error && <div className="error-text">{error}</div>}
          {message && <p style={{ color: '#16a34a', fontSize: 13 }}>{message}</p>}
          <form onSubmit={handleApply}>
            <label>From Date</label>
            <input type="date" required value={form.fromDate} onChange={(e) => setForm({ ...form, fromDate: e.target.value })} />
            <label>To Date</label>
            <input type="date" required value={form.toDate} onChange={(e) => setForm({ ...form, toDate: e.target.value })} />
            <label>Reason</label>
            <textarea rows={3} value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
            <button type="submit" disabled={!myEmployeeId}>Submit Request</button>
          </form>
        </div>
      )}

      <div className="card">
        <h3 style={{ marginTop: 0 }}>{isAdminOrHr ? 'All Leave Requests' : 'My Leave Requests'}</h3>
        <table>
          <thead>
            <tr>
              <th>Employee</th><th>From</th><th>To</th><th>Reason</th><th>Status</th>
              {isAdminOrHr && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {leaves.map((l) => (
              <tr key={l.id}>
                <td>{l.employeeName}</td>
                <td>{l.fromDate}</td>
                <td>{l.toDate}</td>
                <td>{l.reason || '-'}</td>
                <td><span className={`badge ${l.status}`}>{l.status}</span></td>
                {isAdminOrHr && (
                  <td className="row-actions">
                    {l.status === 'PENDING' ? (
                      <>
                        <button className="success" onClick={() => handleAction(l.id, 'APPROVED')}>Approve</button>
                        <button className="danger" onClick={() => handleAction(l.id, 'REJECTED')}>Reject</button>
                      </>
                    ) : '-'}
                  </td>
                )}
              </tr>
            ))}
            {leaves.length === 0 && <tr><td colSpan={isAdminOrHr ? 6 : 5}>No leave requests found.</td></tr>}
          </tbody>
        </table>
      </div>
    </Layout>
  )
}
