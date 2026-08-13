// Provider connection status + balance (no secrets leaked).
import { preflixSaldo } from '../../../providers/preflix'

export default defineEventHandler(async () => {
  const auth = await getPreflixAuth()
  if (!auth) {
    return { connected: false, message: 'Belum ada token preflix. Login dulu di dashboard.' }
  }

  try {
    const saldo = await preflixSaldo(auth)
    return {
      connected: true,
      idUser: auth.idUser,
      saldo: saldo.status === 'success' ? saldo.saldo : null,
    }
  } catch (e: any) {
    return { connected: true, idUser: auth.idUser, saldo: null, error: e.message }
  }
})
