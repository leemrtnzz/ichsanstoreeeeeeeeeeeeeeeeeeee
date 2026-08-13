// Server-side session util: JWT (signed) stateless cookie
import { SignJWT, jwtVerify } from 'jose'

const SECRET = new TextEncoder().encode(
  process.env.NUXT_SESSION_PASSWORD || 'ICHSANSTORE_SECURE_SESSION_PASSWORD_123456789!',
)
const COOKIE_NAME = 'session'
const TTL_SECONDS = 60 * 60 * 24 * 7 // 1 minggu

export interface SessionUser {
  id: string
  email: string
  username: string
  role: string
}

export async function createSession(event: any, user: SessionUser): Promise<string> {
  const token = await new SignJWT({ user })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(`${TTL_SECONDS}s`)
    .sign(SECRET)

  setCookie(event, COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    sameSite: 'lax',
    maxAge: TTL_SECONDS,
  })

  return token
}

export async function getSessionUser(event: any): Promise<SessionUser | null> {
  const token = getCookie(event, COOKIE_NAME)
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, SECRET)
    return (payload as any).user ?? null
  } catch {
    return null
  }
}

export async function destroySession(event: any): Promise<void> {
  deleteCookie(event, COOKIE_NAME)
}
