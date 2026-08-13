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
export async function loginMock(payload: LoginPayload): Promise<AuthResult> {
  try {
    const res = await $fetch<any>('/api/auth/login', {
      method: 'POST',
      body: payload
    })
    return { sukses: true, pesan: res.pesan || 'Login berhasil! Mengalihkan ke dashboard…' }
  } catch (err: any) {
    return { sukses: false, pesan: err.data?.statusMessage || 'Login gagal' }
  }
}

// MOCK DATA — ganti dengan $fetch('/api/auth/signup')
export async function signupMock(payload: SignupPayload): Promise<AuthResult> {
  if (payload.password !== payload.konfirmasiPassword) {
    return { sukses: false, pesan: 'Konfirmasi password tidak cocok.' }
  }
  try {
    const res = await $fetch<any>('/api/auth/register', {
      method: 'POST',
      body: {
        nama: payload.nama,
        email: payload.email,
        password: payload.password,
        konfirmasiPassword: payload.konfirmasiPassword
      }
    })
    return { sukses: true, pesan: res.pesan || 'Akun berhasil dibuat! Silakan login.' }
  } catch (err: any) {
    return { sukses: false, pesan: err.data?.statusMessage || 'Pendaftaran gagal' }
  }
}