export function required(value, label = 'This field') {
  if (value == null || String(value).trim() === '') {
    return `${label} is required`
  }
  return ''
}

export function minLength(value, length, label = 'This field') {
  if (String(value || '').length < length) {
    return `${label} must be at least ${length} characters`
  }
  return ''
}

export function isEmail(value) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!pattern.test(String(value || '').trim())) {
    return 'Enter a valid email address'
  }
  return ''
}

export function passwordsMatch(password, confirm) {
  if (password !== confirm) return 'Passwords do not match'
  return ''
}
