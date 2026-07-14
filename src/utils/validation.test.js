import { describe, expect, it } from 'vitest'
import {
  hasValidationErrors,
  validateEmail,
  validateName,
  validateSettings,
} from './validation'

describe('validateName', () => {
  it('returns an error when name is empty', () => {
    expect(validateName('')).toBe('Name is required')
    expect(validateName('   ')).toBe('Name is required')
  })

  it('returns an error when name is too short', () => {
    expect(validateName('A')).toBe('Name must be at least 2 characters')
  })

  it('returns an error when name is too long', () => {
    expect(validateName('a'.repeat(51))).toBe(
      'Name must be at most 50 characters',
    )
  })

  it('returns null for a valid name', () => {
    expect(validateName('Jane Doe')).toBeNull()
  })
})

describe('validateEmail', () => {
  it('returns an error when email is empty', () => {
    expect(validateEmail('')).toBe('Email is required')
  })

  it('returns an error for an invalid email', () => {
    expect(validateEmail('not-an-email')).toBe('Enter a valid email address')
  })

  it('returns null for a valid email', () => {
    expect(validateEmail('jane@example.com')).toBeNull()
  })
})

describe('validateSettings', () => {
  it('collects field errors', () => {
    const errors = validateSettings({ displayName: '', email: 'bad' })
    expect(errors.displayName).toBe('Name is required')
    expect(errors.email).toBe('Enter a valid email address')
    expect(hasValidationErrors(errors)).toBe(true)
  })

  it('returns no errors for valid settings', () => {
    const errors = validateSettings({
      displayName: 'Jane Doe',
      email: 'jane@example.com',
    })
    expect(hasValidationErrors(errors)).toBe(false)
  })
})
