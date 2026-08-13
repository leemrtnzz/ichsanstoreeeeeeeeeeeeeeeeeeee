export type InvoicePaymentStatus = 'unpaid' | 'paid' | 'expired'
export type InvoiceTransactionStatus = 'pending' | 'process' | 'completed' | 'cancelled'

export interface InvoiceStatus {
    payment: InvoicePaymentStatus
    transaction: InvoiceTransactionStatus
}

export interface InvoiceItem {
    invoiceNumber: string
    product: string
    productImage: string
    itemName: string
    accountLabel: string
    accountId: string
    price: number
    qty: number
    fee: number
    paymentMethod: string
    paymentUrl: string
    status: InvoiceStatus
    message: string
    expiredAt: string
}

interface PendingInvoice {
    data: InvoiceItem
    readyAt: number // ms epoch — invoice baru terlihat setelah timestamp ini (simulasi proses server)
}

// Simulasi "database" in-memory. Ganti dengan fetch asli:
//   $fetch(`/api/invoices/${invoiceNumber}`)
const invoices = new Map<string, PendingInvoice>()

// Durasi simulasi alur (ms) — perpendek/perpanjang sesuai kebutuhan demo
const PROCESS_DELAY_MS = 2500 // invoice "dibuat" di server
const PAYMENT_DELAY_MS = 15000 // user bayar (demo otomatis)
const COMPLETE_DELAY_MS = 22000 // transaksi selesai

export function generateInvoiceNumber(): string {
    const now = new Date()
    const ymd = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, '0'),
        String(now.getDate()).padStart(2, '0'),
    ].join('')
    const rand = Math.random().toString(36).slice(2, 10).toUpperCase()
    return `INV-${ymd}-${rand}`
}

// Buat invoice baru. Nomor langsung dikembalikan, tapi datanya baru "muncul"
// setelah PROCESS_DELAY_MS (simulasi transaksi diproses server).
export function createInvoiceMock(input: {
    product: string
    productImage: string
    itemName: string
    accountLabel: string
    accountId: string
    price: number
    qty: number
    fee: number
    paymentMethod: string
}): string {
    const invoiceNumber = generateInvoiceNumber()
    const data: InvoiceItem = {
        invoiceNumber,
        product: input.product,
        productImage: input.productImage,
        itemName: input.itemName,
        accountLabel: input.accountLabel,
        accountId: input.accountId,
        price: input.price,
        qty: input.qty,
        fee: input.fee,
        paymentMethod: input.paymentMethod,
        paymentUrl: '#',
        status: { payment: 'unpaid', transaction: 'pending' },
        message: 'Silakan untuk melakukan pembayaran dengan metode yang kamu pilih.',
        expiredAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    }

    invoices.set(invoiceNumber, { data, readyAt: Date.now() + PROCESS_DELAY_MS })

    // Demo: simulasi user bayar & transaksi selesai otomatis.
    setTimeout(() => {
        const p = invoices.get(invoiceNumber)
        if (!p) return
        p.data.status = { payment: 'paid', transaction: 'process' }
        p.data.message = 'Pembayaran diterima. Transaksi sedang diproses.'
    }, PAYMENT_DELAY_MS)

    setTimeout(() => {
        const p = invoices.get(invoiceNumber)
        if (!p) return
        p.data.status = { payment: 'paid', transaction: 'completed' }
        p.data.message = 'Transaksi selesai. Semoga harimu menyenangkan! 🎉'
    }, COMPLETE_DELAY_MS)

    return invoiceNumber
}

// Selesai: selama invoice masih "diproses server" → return null, UI menampilkan
// tampilan proses; setelah siap → detail transaksi.
export function getInvoiceMock(invoiceNumber: string): InvoiceItem | null {
    const pending = invoices.get(invoiceNumber)
    if (!pending) return null
    if (Date.now() < pending.readyAt) return null
    return pending.data
}
