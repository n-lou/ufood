import axios from 'axios'

const baseURL = 'https://ufoodapi.herokuapp.com'

export const unsecureApi = axios.create({
  baseURL: baseURL + '/unsecure',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

unsecureApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // ex: redirection login
      console.error('Non authorisé')
    }
    return Promise.reject(error)
  },
)

export const secureApi = axios.create({
  baseURL: baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

secureApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // ex: redirection login
      console.error('Invalid credentials')
    }
    return Promise.reject(error)
  },
)
