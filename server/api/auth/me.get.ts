// Current logged-in user (dipakai header dashboard).
export default defineEventHandler(async (event) => {
  const user = await getSessionUser(event)
  if (!user) {
    throw createError({ statusCode: 401, statusMessage: 'Belum login' })
  }
  return { user }
})
