import { reactive } from 'vue'

export const userStore = reactive({
  userId: null,
  name: null,
  email: null,
  isLoggedIn: false,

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
