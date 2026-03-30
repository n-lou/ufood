import md5 from 'md5'
import { userStore } from '@/stores/userStore'

export const DEFAULT_AVATAR =
  'https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp'

function buildAvatarUrl(email, size = 200) {
  const hash = md5(email.trim().toLowerCase())
  return `https://www.gravatar.com/avatar/${hash}?s=${size}&d=404`
}

export function connectGravatarByEmail(email) {
  if (!email) return { success: false, error: 'Please enter an email.' }
  userStore.avatarUrl = buildAvatarUrl(email)
  return { success: true }
}
