export type PeriodeLeaderboard = 'harian' | 'mingguan' | 'bulanan'

export interface LeaderboardEntry {
  rank: number
  nama: string
  avatar: string
  produk: string
  totalTransaksi: number
  totalBelanja: number
}

interface LeaderboardBase {
  nama: string
  avatar: string
  produk: string
}

const BASE_ENTRIES: LeaderboardBase[] = [
  { nama: 'Raka_Pratama', avatar: '🐯', produk: 'Mobile Legends' },
  { nama: 'Dinda.Kusuma', avatar: '🦊', produk: 'Free Fire' },
  { nama: 'Bagas99', avatar: '🐲', produk: 'PUBG Mobile' },
  { nama: 'Sekar_W', avatar: '🦁', produk: 'Genshin Impact' },
  { nama: 'AndikaZ', avatar: '🐺', produk: 'Valorant' },
  { nama: 'Putri.Melati', avatar: '🐰', produk: 'Honkai: Star Rail' },
  { nama: 'FajarR', avatar: '🦅', produk: 'Call of Duty Mobile' },
  { nama: 'Nabila_S', avatar: '🐸', produk: 'Mobile Legends' },
  { nama: 'Yoga_Aditya', avatar: '🐼', produk: 'Free Fire' },
  { nama: 'Citra.M', avatar: '🐨', produk: 'Genshin Impact' },
]

// Pengali tiap periode agar angka terasa masuk akal (harian < mingguan < bulanan)
const MULTIPLIER: Record<PeriodeLeaderboard, number> = {
  harian: 1,
  mingguan: 5.5,
  bulanan: 21,
}

// MOCK DATA — ganti dengan fetch asli, mis: $fetch(`/api/leaderboard?periode=${periode}`)
export function getLeaderboardMock(periode: PeriodeLeaderboard): LeaderboardEntry[] {
  const pengali = MULTIPLIER[periode]

  return BASE_ENTRIES.map((base, i) => {
    const bobot = BASE_ENTRIES.length - i
    return {
      rank: i + 1,
      nama: base.nama,
      avatar: base.avatar,
      produk: base.produk,
      totalTransaksi: Math.round((bobot * 3 + 4) * pengali),
      totalBelanja: Math.round((bobot * 185_000 + 90_000) * pengali),
    }
  })
}

export const DAFTAR_PERIODE: { key: PeriodeLeaderboard; label: string }[] = [
  { key: 'harian', label: 'Top 10 - Hari Ini' },
  { key: 'mingguan', label: 'Top 10 - Minggu Ini' },
  { key: 'bulanan', label: 'Top 10 - Bulan Ini' },
]