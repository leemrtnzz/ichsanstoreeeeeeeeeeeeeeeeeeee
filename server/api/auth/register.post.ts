import bcrypt from 'bcryptjs'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  if (!body.email || !body.password || !body.nama) {
    throw createError({ statusCode: 400, statusMessage: 'Nama, Email, dan password wajib diisi' })
  }

  if (body.password !== body.konfirmasiPassword) {
    throw createError({ statusCode: 400, statusMessage: 'Konfirmasi password tidak cocok' })
  }

  // Cek apakah email sudah terdaftar
  const existing = await prisma.user.findUnique({ where: { email: body.email } })
  if (existing) {
    throw createError({ statusCode: 400, statusMessage: 'Email sudah terdaftar' })
  }

  // Hash password sebelum disimpan (bcrypt, cost 10).
  const passwordHash = await bcrypt.hash(body.password, 10)
  const role = 'user' // Default role

  await prisma.user.create({
    data: {
      id: crypto.randomUUID(),
      username: body.nama,
      email: body.email,
      password: passwordHash,
      role,
    },
  })

  return {
    sukses: true,
    pesan: 'Pendaftaran berhasil, silakan login.'
  }
})
