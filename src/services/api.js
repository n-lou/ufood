import axios from 'axios'
import Cookies from 'js-cookie'
import router from '@/router'
import { userStore } from '@/stores/userStore'
import { toastStore } from '@/stores/toastStore'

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
      toastStore.showToast('Session expired. Please log in again.')
      router.push('/login')
    } else if (error.response?.status === 403) {
      toastStore.showToast('You are not authorized to access this resource.')
    } else if (error.response?.status === 404) {
      toastStore.showToast('The resource you are looking for does not exist.')
    } else if (error.response?.status === 500) {
      toastStore.showToast('An error occurred on the server. Please try again later.')
    }

    return Promise.reject(error)
  },
)

export default api
