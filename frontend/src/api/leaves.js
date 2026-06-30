import api from './axios'

export const applyLeave = (data) => api.post('/leaves/apply', data)
export const getMyLeaves = (employeeId) => api.get(`/leaves/my/${employeeId}`)
export const getAllLeaves = () => api.get('/leaves')
export const getPendingLeaves = () => api.get('/leaves/pending')
export const updateLeaveStatus = (id, data) => api.patch(`/leaves/${id}/status`, data)
