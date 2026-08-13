# REDIS SCHEMA — ICHSANSTORE.id

Dokumen desain key Redis untuk mengamankan alur transaksi dari **duplikasi**
(double-click, retry user, callback ganda) dan **transaksi berlebih**
(oversell stock, pemakaian voucher > limit).

> Redis dipakai sebagai lapisan **guard / idempotency / rate-limit**, BUKAN
> database utama. Data final tetap di MySQL (`transactions`, `vouchers`, dll).
> Key yang punya TTL akan hilang otomatis — itu memang desainnya.

## 1. Aturan penamaan key

Format: `domain:konteks:entitas`

- Semua key lowercase, tanpa spasi (pakai `:` sebagai separator).
- Setiap key yang dipakai sebagai lock/idempotency WAJIB punya TTL.
- Key transaksi berakhir dengan `{invoice}` atau `{idempotencyKey}`.

## 2. Daftar key

| Key | Type | TTL | Kegunaan | Perintah contoh |
|---|---|---|---|---|
| `txn:idem:{key}` | STRING | 24 jam | **Idempotency**: cegah checkout yang sama dibuat 2x (double-click / retry). Value = invoice ID. | `SET txn:idem:req-abc INV-20260813-0001 NX EX 86400` |
| `txn:lock:user:{userId}` | STRING | 10 dtk | **Distributed lock**: satu user hanya boleh punya 1 proses transaksi berjalan. | `SET txn:lock:user:u1 tok123 NX PX 10000` |
| `txn:lock:product:{productId}` | STRING | 5 dtk | Lock update stock produk saat transaksi (serialize). | `SET txn:lock:product:p1 tok456 NX PX 5000` |
| `stock:{productId}` | STRING (int) | permanen | **Sisa stock** atomik; dicek & dikurang dalam 1 operasi Lua (anti oversell). | `GET stock:p1`, `DECR stock:p1` |
| `rl:create:{userId}` | STRING (int) | 1 menit | Rate limit: maks N percobaan buat transaksi per menit. | `INCR rl:create:u1` + `EXPIRE` |
| `rl:pay:{userId}` | STRING (int) | 5 menit | Rate limit percobaan bayar (anti spam konfirmasi). | `INCR rl:pay:u1` + `EXPIRE` |
| `pay:callback:{paymentRef}` | STRING | 24 jam | **Idempotency callback gateway**: pembayaran yang sama tidak diproses 2x. | `SET pay:callback:PAY-999 INV-... NX EX 86400` |
| `voucher:redeem:{code}:{userId}` | STRING | 24 jam | Anti pakai voucher yang sama oleh user berulang. | `SET voucher:redeem:WELCOME:u1 1 NX EX 86400` |
| `seq:buycode:{productId}` | STRING (int) | permanen | Generate `unique_code_buy` unik berurutan per produk. | `INCR seq:buycode:p1` → 125 |

## 3. Alur cegah duplikat (checkout)

```
1. client kirim idempotencyKey (uuid acak, dibuat sekali di form checkout)
2. SET txn:idem:{key} {invoice} NX EX 86400
      → berhasil = request pertama → lanjut buat transaksi
      → nil     = request duplikat → kembalikan invoice yang sudah ada (jangan buat baru)
3. lock user: SET txn:lock:user:{userId} tok NX PX 10000
      → gagal = ada transaksi lain sedang berjalan → tolak
4. lock product + cek stock (Lua script di bawah) → kurangi stock atomik
5. kurangi limit voucher (jika pakai) di dalam MySQL transaction + INCR used_count
6. unlock semua
```

## 4. Lua script wajib (atomic, anti oversell)

**Cek & kurangi stock** — jalankan di Redis supaya 2 request tidak "menang" bareng:

```lua
-- KEYS[1] = stock:{productId}
-- KEYS[2] = txn:lock:product:{productId}
-- ARGV[1] = lock token
-- ARGV[2] = jumlah yang mau dibeli
-- Return: 1 = ok, 0 = stock habis, -1 = lock tak dimiliki

if redis.call('GET', KEYS[2]) ~= ARGV[1] then
  return -1
end
local s = tonumber(redis.call('GET', KEYS[1]) or '0')
if s < tonumber(ARGV[2]) then
  return 0
end
redis.call('DECRBY', KEYS[1], ARGV[2])
return 1
```

Panggil via `EVAL` (atau `SCRIPT LOAD` + `EVALSHA`). `stock:{productId}`
disinkronkan dari `products.stock` saat service start / saat produk di-update.

## 5. Contoh pemakaian redis-cli (dev)

```bash
# idempotency — request pertama dapat invoice
SET txn:idem:req-abc INV-20260813-0001 NX EX 86400   # OK
SET txn:idem:req-abc INV-20260813-0001 NX EX 86400   # (nil) → duplikat, batalkan

# rate limit 10 percobaan/menit
INCR rl:create:u1 ; EXPIRE rl:create:u1 60            # cek nilai < 10

# lock user 10 detik
SET txn:lock:user:u1 tok123 NX PX 10000

# generate kode beli unik per produk
INCR seq:buycode:p1
```

## 6. Monitoring & cleanup

- `SCAN MATCH txn:idem:* COUNT 100` — lihat idempotency aktif
- `KEYS *` — dev only, jangan di production
- `INFO memory` / `DBSIZE` — cek beban
- Key dengan TTL dibersihkan Redis otomatis; `seq:*` dan `stock:*` permanen
  (perlu di-reset manual bila data produksi di-reimport).
