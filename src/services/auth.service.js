import { api } from './api'

//Login
export function login(formData) {
  const body = {
    email: formData.email,
    password: formData.password,
  }
  return api.post('/login', body)
}

//Register
export function register(formData) {
  const body = {
    name: formData.name,
    email: formData.email,
    password: formData.password,
  }
  return api.post('/signup', body)
}

//Get user info by token
export function getUserInfo() {
  return api.get('/tokenInfo')
}
