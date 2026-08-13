export interface ProdukVarian {
  id: string
  label: string
  hargaCoret?: number
  harga: number
  populer?: boolean
  hemat?: boolean
}

export interface ProdukMetodeBayar {
  id: string
  label: string
  ket: string
}

export interface ProdukUlasan {
  nama: string
  komentar: string
  bintang: number
}

export interface ProdukTerkait {
  slug: string
  nama: string
  hargaMulai: number
}

export interface Produk {
  slug: string
  nama: string
  penerbit: string
  kategori: string
  rating: number
  jumlahUlasan: number
  terjualLabel: string
  badge?: string
  deskripsi: string
  caraTopUp: { judul: string; detail: string }[]
  varian: ProdukVarian[]
  metodeBayar: ProdukMetodeBayar[]
  ulasan: ProdukUlasan[]
  terkait: ProdukTerkait[]
}

/**
 * MOCK DATA — ganti dengan fetch asli di halaman [slug].vue, contoh:
 *   await $fetch(`/api/produk/${slug}`)
 */
export function getProdukMock(slug: string): Produk {
  return {
    slug,
    nama: 'Mobile Legends — Diamonds',
    penerbit: 'Moonton',
    kategori: 'Top Up Game',
    rating: 4.9,
    jumlahUlasan: 18240,
    terjualLabel: '120rb+ terjual bulan ini',
    badge: 'PALING LARIS',
    deskripsi:
      'Top up Diamonds Mobile Legends resmi & instan. Masukkan User ID dan Zone ID kamu, pilih nominal, bayar, Diamonds langsung masuk ke akun tanpa perlu login.',
    caraTopUp: [
      { judul: 'Masukkan User ID & Zone ID', detail: 'Cek di halaman profil game kamu, format: 123456789 (1234).' },
      { judul: 'Pilih nominal Diamond', detail: 'Sesuaikan dengan kebutuhan, makin besar nominal makin hemat per-Diamond.' },
      { judul: 'Pilih metode pembayaran', detail: 'QRIS, e-wallet, atau transfer bank — pilih yang paling gampang.' },
      { judul: 'Selesaikan pembayaran', detail: 'Diamonds masuk otomatis ke akun dalam 1–5 menit setelah pembayaran sukses.' },
    ],
    varian: [
      { id: 'v1', label: '86 Diamonds', hargaCoret: 22000, harga: 20500 },
      { id: 'v2', label: '172 Diamonds', hargaCoret: 43000, harga: 40500, populer: true },
      { id: 'v3', label: '257 Diamonds', hargaCoret: 64000, harga: 60500 },
      { id: 'v4', label: '344 Diamonds', hargaCoret: 85000, harga: 80500 },
      { id: 'v5', label: '706 Diamonds', hargaCoret: 172000, harga: 163500 },
      { id: 'v6', label: '2196 Diamonds', hargaCoret: 516000, harga: 489500, hemat: true },
    ],
    metodeBayar: [
      { id: 'qris', label: 'QRIS', ket: 'Semua e-wallet & m-banking' },
      { id: 'gopay', label: 'GoPay', ket: 'Saldo GoPay' },
      { id: 'ovo', label: 'OVO', ket: 'Saldo OVO' },
      { id: 'va-bca', label: 'VA BCA', ket: 'Virtual Account' },
      { id: 'va-bni', label: 'VA BNI', ket: 'Virtual Account' },
      { id: 'alfamart', label: 'Alfamart', ket: 'Bayar di kasir' },
    ],
    ulasan: [
      { nama: 'Rizky A.', komentar: 'Masuk 2 menit doang, mantap!', bintang: 5 },
      { nama: 'Dewi P.', komentar: 'Harga paling murah dibanding tempat lain.', bintang: 5 },
      { nama: 'Budi S.', komentar: 'Proses cepat, CS responsif juga.', bintang: 4 },
      { nama: 'Nadia F.', komentar: 'Langganan top up di sini terus.', bintang: 5 },
    ],
    terkait: [
      { slug: 'free-fire-diamonds', nama: 'Free Fire — Diamonds', hargaMulai: 8500 },
      { slug: 'pubg-mobile-uc', nama: 'PUBG Mobile — UC', hargaMulai: 15500 },
      { slug: 'genshin-impact-genesis-crystal', nama: 'Genshin Impact — Genesis Crystal', hargaMulai: 16000 },
      { slug: 'valorant-points', nama: 'Valorant — Points', hargaMulai: 12500 },
    ],
  }
}
