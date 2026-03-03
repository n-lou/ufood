import axios from 'axios'
import Cookies from 'js-cookie'
import router from '@/router'
import { userStore } from '@/stores/userStore'

const baseURL = 'https://ufoodapi.herokuapp.com'

export const api = axios.create({
  baseURL: baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('token')
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      userStore.clearUser()
      Cookies.remove('token')
      router.push('/login')
    }
    return Promise.reject(error)
  },
)

export default api
