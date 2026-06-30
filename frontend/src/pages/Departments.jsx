import React, { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { getDepartments, createDepartment, updateDepartment, deleteDepartment } from '../api/departments'

export default function Departments() {
  const [departments, setDepartments] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', description: '' })
  const [error, setError] = useState('')

  const load = () => getDepartments().then((res) => setDepartments(res.data)).catch(() => {})

  useEffect(() => { load() }, [])

  const openCreate = () => {
    setEditing(null)
    setForm({ name: '', description: '' })
    setError('')
    setShowModal(true)
  }

  const openEdit = (d) => {
    setEditing(d)
    setForm({ name: d.name, description: d.description || '' })
    setError('')
    setShowModal(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editing) {
        await updateDepartment(editing.id, form)
      } else {
        await createDepartment(form)
      }
      setShowModal(false)
      load()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save department')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this department?')) return
    await deleteDepartment(id)
    load()
  }

  return (
    <Layout>
      <div className="flex-between" style={{ marginBottom: 16 }}>
        <h1 style={{ margin: 0 }}>Departments</h1>
        <button onClick={openCreate}>+ Add Department</button>
      </div>
      <div className="card">
        <table>
          <thead>
            <tr><th>Name</th><th>Description</th><th>Employees</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {departments.map((d) => (
              <tr key={d.id}>
                <td>{d.name}</td>
                <td>{d.description}</td>
                <td>{d.employeeCount}</td>
                <td className="row-actions">
                  <button className="secondary" onClick={() => openEdit(d)}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(d.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {departments.length === 0 && <tr><td colSpan={4}>No departments yet.</td></tr>}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
            <h3>{editing ? 'Edit Department' : 'Add Department'}</h3>
            {error && <div className="error-text">{error}</div>}
            <label>Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <label>Description</label>
            <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <div className="row-actions">
              <button type="submit">Save</button>
              <button type="button" className="secondary" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </Layout>
  )
}
