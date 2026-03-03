import { reactive } from 'vue'

export const userStore = reactive({
  userId: null,
  name: null,
  email: null,
  isLoggedIn: false,

  getUserId() {
    return this.userId
  },

  getUsername() {
    return this.name
  },

  getEmail() {
    return this.email
  },

  getIsLoggedIn() {
    return this.isLoggedIn
  },

  setUser(userData) {
    this.userId = userData.id
    this.name = userData.name
    this.email = userData.email
    this.isLoggedIn = true
  },

  clearUser() {
    this.userId = null
    this.name = null
    this.email = null
    this.isLoggedIn = false
  },
})
