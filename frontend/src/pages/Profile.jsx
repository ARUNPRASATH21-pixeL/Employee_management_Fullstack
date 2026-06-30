import React, { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { getMyProfile } from '../api/employees'

export default function Profile() {
  const [profile, setProfile] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getMyProfile()
      .then((res) => setProfile(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load profile'))
  }, [])

  return (
    <Layout>
      <h1 style={{ marginTop: 0 }}>My Profile</h1>
      {error && <div className="error-text">{error}</div>}
      {profile && (
        <div className="card" style={{ maxWidth: 480 }}>
          <p><strong>Employee ID:</strong> {profile.id}</p>
          <p><strong>Name:</strong> {profile.name}</p>
          <p><strong>Email:</strong> {profile.email}</p>
          <p><strong>Role:</strong> {profile.role}</p>
          <p><strong>Designation:</strong> {profile.designation || '-'}</p>
          <p><strong>Department:</strong> {profile.departmentName || '-'}</p>
          <p><strong>Phone:</strong> {profile.phone || '-'}</p>
          <p><strong>Salary:</strong> {profile.salary ?? '-'}</p>
          <p><strong>Joining Date:</strong> {profile.joiningDate || '-'}</p>
          <p><strong>Address:</strong> {profile.address || '-'}</p>
        </div>
      )}
    </Layout>
  )
}
