import { reactive } from 'vue'

export const userStore = reactive({
  name: '',
  email: '',
  isLoggedIn: false,

  setUser(userData) {
    this.name = userData.name
    this.email = userData.email
    this.isLoggedIn = true
  },

  clearUser() {
    this.name = null
    this.email = null
    this.isLoggedIn = false
  },
})
