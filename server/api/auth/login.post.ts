import bcrypt from 'bcryptjs'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  if (!body.email || !body.password) {
    throw createError({ statusCode: 400, statusMessage: 'Email dan password wajib diisi' })
  }

  const user = await prisma.user.findUnique({
    where: { email: body.email },
    select: { id: true, email: true, username: true, role: true, password: true },
  })

  if (!user) {
    throw createError({ statusCode: 401, statusMessage: 'Email tidak ditemukan' })
  }

  // Verifikasi password dengan bcrypt (hash tersimpan, bukan plaintext).
  const passwordBenar = await bcrypt.compare(body.password, user.password)
  if (!passwordBenar) {
    throw createError({ statusCode: 401, statusMessage: 'Password salah' })
  }

  // Set session: JWT stateless cookie (lihat server/utils/session.ts)
  await createSession(event, {
    id: user.id,
    email: user.email,
    username: user.username,
    role: user.role
  })

  return {
    sukses: true,
    pesan: 'Login berhasil',
    user: { id: user.id, username: user.username, email: user.email, role: user.role }
  }
})
