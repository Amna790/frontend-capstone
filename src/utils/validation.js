export function validateName(name) {
  const trimmed = name?.trim() ?? ''

  if (!trimmed) {
    return 'Name is required'
  }
  if (trimmed.length < 2) {
    return 'Name must be at least 2 characters'
  }
  if (trimmed.length > 50) {
    return 'Name must be at most 50 characters'
  }
  return null
}

export function validateEmail(email) {
  const trimmed = email?.trim() ?? ''

  if (!trimmed) {
    return 'Email is required'
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(trimmed)) {
    return 'Enter a valid email address'
  }
  return null
}

export function validateSettings(settings) {
  return {
    displayName: validateName(settings.displayName),
    email: validateEmail(settings.email),
  }
}

export function hasValidationErrors(errors) {
  return Object.values(errors).some(Boolean)
}
