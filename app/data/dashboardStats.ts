export interface DashboardStat {
  label: string
  value: string
  icon: string
  accent: 'volt' | 'pop' | 'signal'
}

// MOCK DATA — ganti dengan fetch asli ($fetch(`/api/dashboard/stats`))
export function getDashboardStatsMock(): DashboardStat[] {
  return [
    { label: 'Transaksi Hari Ini', value: '128', icon: '🎟️', accent: 'volt' },
    { label: 'Pendapatan Hari Ini', value: 'Rp 15.420.000', icon: '💰', accent: 'pop' },
    { label: 'Produk Aktif', value: '342', icon: '📦', accent: 'signal' },
    { label: 'Banner Tayang', value: '5', icon: '🖼️', accent: 'volt' },
  ]
}