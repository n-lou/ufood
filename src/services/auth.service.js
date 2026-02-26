import { secureApi } from './api'

//Login
export function login(formData) {
  const body = {
    email: formData.email,
    password: formData.password,
  }
  return secureApi.post('/login', body)
}

//Signup
export function signup(formData) {
  const body = {
    name: formData.name,
    email: formData.email,
    password: formData.password,
  }
  return secureApi.post('/signup', body)
}

//Get user info by token
export function getUserInfo() {
  return secureApi.get('/tokenInfo')
}
