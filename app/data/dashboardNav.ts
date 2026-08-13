export interface DashboardNavItem {
  label: string
  icon: string
  to: string
}

export interface DashboardNavGroup {
  key: string
  label: string
  icon: string
  items: DashboardNavItem[]
}

// MOCK DATA — ganti dengan config menu asli (mis. role-based dari backend)
export function getDashboardNavGroups(): DashboardNavGroup[] {
  return [
    {
      key: 'produk',
      label: 'Pengelolaan Produk',
      icon: '🎮',
      items: [
        { label: 'Daftar Produk', icon: '📦', to: '/dashboard/produk' },
        { label: 'Tambah Produk', icon: '➕', to: '/dashboard/produk/tambah' },
        { label: 'Stok & Harga', icon: '💰', to: '/dashboard/produk/stok' },
      ],
    },
    {
      key: 'banner',
      label: 'Banner',
      icon: '🖼️',
      items: [
        { label: 'Daftar Banner', icon: '🗂️', to: '/dashboard/banner' },
        { label: 'Tambah Banner', icon: '➕', to: '/dashboard/banner/tambah' },
      ],
    },
    {
      key: 'app-config',
      label: 'App Config',
      icon: '⚙️',
      items: [
        { label: 'Pengaturan Umum', icon: '🛠️', to: '/dashboard/app-config' },
        { label: 'Metode Pembayaran', icon: '💳', to: '/dashboard/app-config/pembayaran' },
        { label: 'Provider Preflix', icon: '🔑', to: '/dashboard/app-config/preflix' },
      ],
    },
    {
      key: 'kategori',
      label: 'Kategori Produk',
      icon: '🏷️',
      items: [
        { label: 'Daftar Kategori', icon: '📋', to: '/dashboard/kategori' },
        { label: 'Tambah Kategori', icon: '➕', to: '/dashboard/kategori/tambah' },
      ],
    },
  ]
}