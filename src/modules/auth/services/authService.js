import api from '@/api/api'

export const loginRequest = async (data) => {
  const response = await api.post('/login', data)
  return response.data
}

export const getMe = async () => {
  const response = await api.get('/me')
  return response.data
}

export const logoutRequest = async () => {
  const response = await api.post('/logout')
  return response.data
}
