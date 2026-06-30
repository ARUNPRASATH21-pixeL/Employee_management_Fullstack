import api from './axios'

export const markAttendance = (data) => api.post('/attendance/mark', data)
export const getAttendanceByEmployee = (employeeId) => api.get(`/attendance/employee/${employeeId}`)
export const getAllAttendance = () => api.get('/attendance')
export const getAttendanceByDate = (date) => api.get(`/attendance/date/${date}`)
