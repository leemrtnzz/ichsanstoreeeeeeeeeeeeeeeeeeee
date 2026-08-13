export function isEmailValid(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function passwordStrengthLabel(password: string) {
  if (password.length === 0) return ''
  if (password.length < 6) return 'Lemah'
  if (password.length < 10) return 'Cukup'
  return 'Kuat'
}