import api from './api'
import { removeEmptyValues } from '../utils/removeEmptyValues'

export function getUsers(filters = {}) {
  return api.get('/users', { params: removeEmptyValues(filters) })
}

export function getUser(id) {
  return api.get(`/users/${id}`)
}

export function getRestaurantVisitsForUser(id) {
  return api.get(`/users/${id}/restaurants/visits?limit=100`)
}

export function getFavorites(userId, params = {}) {
  return api.get(`/users/${userId}/favorites`, { params })
}

export function getFollowersAndFollowing(id) {
  return api.get(`/follow/${id}`)
}

export function followUser(targetUserId) {
  return api.post(`/follow`, { id: targetUserId })
}

export function unfollowUser(targetUserId) {
  return api.delete(`/follow/${targetUserId}`)
}
