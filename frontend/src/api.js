import axios from 'axios'

// base api instance
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000
})

export const getAssets = (params) => API.get('/assets', { params })
export const getAsset = (id) => API.get(`/assets/${id}`)
export const createAsset = (data) => API.post('/assets', data)
export const updateAsset = (id, data) => API.put(`/assets/${id}`, data)
export const deleteAsset = (id) => API.delete(`/assets/${id}`)
export const markDamaged = (id) => API.patch(`/assets/${id}/damage`)

export const allocateAsset = (data) => API.post('/allocations/allocate', data)
export const returnAsset = (id) => API.post(`/allocations/return/${id}`)
export const getAllocationHistory = () => API.get('/allocations/history')

export const getDashboardStats = () => API.get('/dashboard/stats')

export default API
