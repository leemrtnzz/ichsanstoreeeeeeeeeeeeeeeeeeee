export interface LoginPayload {
  email: string
  password: string
  ingatSaya: boolean
}

export interface SignupPayload {
  nama: string
  email: string
  password: string
  konfirmasiPassword: string
  setujuSyarat: boolean
}

export interface AuthResult {
  sukses: boolean
  pesan: string
}

// MOCK DATA — ganti dengan $fetch('/api/auth/login')
export function loginMock(payload: LoginPayload): Promise<AuthResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (payload.email && payload.password.length >= 6) {
        resolve({ sukses: true, pesan: 'Login berhasil! Mengalihkan ke dashboard…' })
      } else {
        resolve({ sukses: false, pesan: 'Email atau password salah.' })
      }
    }, 800)
  })
}

// MOCK DATA — ganti dengan $fetch('/api/auth/signup')
export function signupMock(payload: SignupPayload): Promise<AuthResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (payload.password !== payload.konfirmasiPassword) {
        resolve({ sukses: false, pesan: 'Konfirmasi password tidak cocok.' })
        return
      }
      resolve({ sukses: true, pesan: 'Akun berhasil dibuat! Silakan login.' })
    }, 800)
  })
}