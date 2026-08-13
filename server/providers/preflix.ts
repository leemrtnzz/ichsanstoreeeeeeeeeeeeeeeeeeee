// Preflix provider adapter (monolith server-side).
// Each provider has its own URL/body shape; this file knows preflix only.
// Credentials/token are read from app_config (MySQL) — never from the browser.

export interface PreflixAuth {
  idUser: string
  token: string
}

// Static params baked into the official app (keep as-is).
const APP = { r: "139100", pkg: "com.preflix1", api: "76" }

const ENDPOINTS = {
  olshop: "https://api2.bukaolshop.com/olshop",
  transaksi: "https://preflix.my.id/app/endpoint_transaksi_v2.php",
}

const HEADERS_URLENCODED = {
  "User-Agent": "okhttp/3.14.9",
  Accept: "application/json, text/plain, */*",
  "Content-Type": "application/x-www-form-urlencoded",
  Connection: "keep-alive",
  "Accept-Encoding": "gzip, deflate",
}

const HEADERS_WEBVIEW = {
  "user-agent":
    "com.preflix1 Bukaolshop Mozilla/5.0 (Linux; Android 16; sdk_gphone64_x86_64 Build/BE2A.250530.026.F3; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/133.0.6943.137 Mobile Safari/537.36",
  accept: "application/json, text/javascript, */*; q=0.01",
  "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
  origin: "https://preflix1.tokowebku.com",
  "x-requested-with": "com.preflix1",
  referer: "https://preflix1.tokowebku.com/",
}

function buildParams(extra: Record<string, string>) {
  return new URLSearchParams({ ...APP, ...extra })
}

/** Login → returns auth (token + id_user) + profile. Use this to refresh token. */
export async function preflixLogin(email: string, password: string) {
  const form = buildParams({ password, email })

  const raw = await $fetch<string>(`${ENDPOINTS.olshop}/auth/login.php`, {
    method: "POST",
    body: form,
    headers: HEADERS_URLENCODED,
  })
  const data = JSON.parse(raw)

  if (!data.token || !data.id_user) {
    return { status: "error" as const, message: "Email atau password salah" }
  }

  // Fetch profile (optional; may 403 — tolerate).
  let profile = {}
  try {
    const profileRaw = await $fetch<string>(
      `${ENDPOINTS.olshop}/dashboard/akun.php`,
      {
        method: "POST",
        body: buildParams({ id_user: data.id_user, token: data.token }),
        headers: HEADERS_URLENCODED,
      },
    )
    const parsed = JSON.parse(profileRaw)
    if (parsed?.data) profile = parsed.data
  } catch {
    // profile is best-effort
  }

  return {
    status: "success" as const,
    data: { token: data.token, id_user: data.id_user, email: data.email, ...profile },
  }
}

/** Current balance (saldo). */
export async function preflixSaldo(auth: PreflixAuth) {
  const raw = await $fetch<string>(`${ENDPOINTS.olshop}/akun/saldo/get_saldo_terbaru.php`, {
    method: "POST",
    body: buildParams({ id_user: auth.idUser, token: auth.token }),
    headers: HEADERS_URLENCODED,
  })
  const data = JSON.parse(raw)
  if (data.source) return { status: "success" as const, saldo: data.saldo }
  return { status: "error" as const, message: "Gagal memuat saldo" }
}

/** Place an order via the transaction endpoint (koneksi = order). */
export async function preflixOrder(auth: PreflixAuth, payload: Record<string, unknown>) {
  const form = buildParams({
    id_user: auth.idUser,
    token: auth.token,
    ...Object.fromEntries(
      Object.entries(payload).map(([k, v]) => [k, String(v)]),
    ),
  })
  const res = await $fetch<unknown>(ENDPOINTS.transaksi, {
    method: "POST",
    body: form,
    headers: HEADERS_WEBVIEW,
  })
  let data: any = res
  if (typeof res === "string") {
    try { data = JSON.parse(res) } catch { /* keep raw */ }
  }
  if (data?.status === "error") return { status: "error" as const, message: data.message || "Pesanan gagal" }
  return data
}

/** Order history for a member (koneksi = get_order_member). */
export async function preflixHistory(idUser: string) {
  const res = await $fetch<unknown>(
    `${ENDPOINTS.transaksi}?koneksi=get_order_member&id_user=${idUser}`,
    {
      method: "GET",
      headers: HEADERS_WEBVIEW,
    },
  )
  let data: any = res
  if (typeof res === "string") {
    try { data = JSON.parse(res) } catch { /* keep raw */ }
  }
  return data
}

/** Generic transaction endpoint call (koneksi = get_kategori, get_produk, ...). */
export async function preflixTransaksi(payload: Record<string, unknown>) {
  const form = new URLSearchParams(
    Object.fromEntries(Object.entries(payload).map(([k, v]) => [k, String(v)])),
  )
  const res = await $fetch<unknown>(ENDPOINTS.transaksi, {
    method: "POST",
    body: form,
    headers: HEADERS_WEBVIEW,
  })
  let data: any = res
  if (typeof res === "string") {
    try { data = JSON.parse(res) } catch { /* keep raw */ }
  }
  return data
}

/** Top-up balance → returns payment URL. */
export async function preflixTopup(auth: PreflixAuth, jumlahTopup: number) {
  const jumlah = String(jumlahTopup)
  if (jumlahTopup < 10000) {
    throw createError({ statusCode: 400, statusMessage: "Minimal topup Rp 10.000" })
  }

  const base = buildParams({ id_user: auth.idUser, token: auth.token })

  // Step 1: initiate
  const step1Raw = await $fetch<string>(`${ENDPOINTS.olshop}/akun/saldo/set_topup.php`, {
    method: "POST",
    body: new URLSearchParams({ ...Object.fromEntries(base), jumlah_topup: jumlah }),
    headers: HEADERS_URLENCODED,
  })
  const step1 = JSON.parse(step1Raw)
  if (step1.override !== 1) {
    throw createError({ statusCode: 400, statusMessage: "Topup gagal diinisiasi" })
  }

  // Step 2: get payment URL
  const step2Raw = await $fetch<string>(`${ENDPOINTS.olshop}/akun/saldo/override_topup.php`, {
    method: "POST",
    body: base,
    headers: HEADERS_URLENCODED,
  })
  const step2 = JSON.parse(step2Raw)
  if (!step2.url) {
    throw createError({ statusCode: 500, statusMessage: "Gagal mendapatkan URL pembayaran" })
  }
  return { status: "success", payment_url: step2.url }
}
