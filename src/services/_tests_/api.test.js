import { expect, test } from 'vitest'
import { api } from '@/services/api'
import Cookies from 'js-cookie'

test('should create an api instance', () => {
  expect(api).toBeDefined()
})

test('cookies should be set', () => {
  expect(Cookies.get('token')).toBeDefined()
})
