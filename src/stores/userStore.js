import { reactive } from 'vue'
import Cookies from 'js-cookie'
import { getUserInfo } from '@/services/auth.service.js'

export const userStore = reactive({
  userId: null,
  name: null,
  email: null,
  avatarUrl: null,
  isLoggedIn: false,
  followers: [],
  following: [],
  isInitialized: false,

  async fetchUser() {
    const token = Cookies.get('token')

    if (!token) {
      this.isInitialized = true
      return
    }

    try {
      const response = await getUserInfo()
      this.setUser(response.data)
    } catch {
      Cookies.remove('token')
      this.clearUser()
    } finally {
      this.isInitialized = true
    }
  },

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
    this.avatarUrl = null
    this.isLoggedIn = false
  },

  getFollowers() {
    return this.followers || []
  },

  getFollowing() {
    return this.following || []
  },

  setFollowersAndFollowing(data) {
    this.followers = data.followers || []
    this.following = data.following || []
  },

  addFollower(followerData) {
    if (!this.followers.find((f) => f.id === followerData.id)) {
      this.followers.push(followerData)
    }
  },

  removeFollower(followerId) {
    this.followers = this.followers.filter((f) => f.id !== followerId)
  },

  addFollowing(followingData) {
    if (!this.following.find((f) => f.id === followingData.id)) {
      this.following.push(followingData)
    }
  },

  removeFollowing(followingId) {
    this.following = this.following.filter((f) => f.id !== followingId)
  },
})
