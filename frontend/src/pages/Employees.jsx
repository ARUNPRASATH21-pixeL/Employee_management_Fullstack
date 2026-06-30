import React, { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { getEmployees, updateEmployee, deleteEmployee } from '../api/employees'
import { getDepartments } from '../api/departments'
import { useAuth } from '../context/AuthContext'

export default function Employees() {
  const { user } = useAuth()
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({})
  const [error, setError] = useState('')

  const load = () => getEmployees().then((res) => setEmployees(res.data)).catch(() => {})

  useEffect(() => {
    load()
    getDepartments().then((res) => setDepartments(res.data)).catch(() => {})
  }, [])

  const openEdit = (emp) => {
    setEditing(emp)
    setForm({
      name: emp.name, phone: emp.phone || '', designation: emp.designation || '',
      salary: emp.salary || '', address: emp.address || '', departmentId: emp.departmentId || ''
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await updateEmployee(editing.id, {
        ...form,
        salary: form.salary ? Number(form.salary) : null,
        departmentId: form.departmentId ? Number(form.departmentId) : null,
      })
      setEditing(null)
      load()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update employee')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Remove this employee?')) return
    await deleteEmployee(id)
    load()
  }

  return (
    <Layout>
      <h1 style={{ marginTop: 0 }}>Employees</h1>
      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Name</th><th>Email</th><th>Role</th><th>Designation</th>
              <th>Department</th><th>Salary</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.role}</td>
                <td>{emp.designation || '-'}</td>
                <td>{emp.departmentName || '-'}</td>
                <td>{emp.salary ?? '-'}</td>
                <td className="row-actions">
                  <button className="secondary" onClick={() => openEdit(emp)}>Edit</button>
                  {user?.role === 'ADMIN' && (
                    <button className="danger" onClick={() => handleDelete(emp.id)}>Delete</button>
                  )}
                </td>
              </tr>
            ))}
            {employees.length === 0 && <tr><td colSpan={7}>No employees found.</td></tr>}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="modal-overlay" onClick={() => setEditing(null)}>
          <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
            <h3>Edit Employee</h3>
            {error && <div className="error-text">{error}</div>}
            <label>Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <label>Phone</label>
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <label>Designation</label>
            <input value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} />
            <label>Salary</label>
            <input type="number" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} />
            <label>Department</label>
            <select value={form.departmentId} onChange={(e) => setForm({ ...form, departmentId: e.target.value })}>
              <option value="">-- None --</option>
              {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
            <label>Address</label>
            <textarea rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            <div className="row-actions">
              <button type="submit">Save</button>
              <button type="button" className="secondary" onClick={() => setEditing(null)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </Layout>
  )
}
