// Server-side util to read/write app_config via Prisma. Auto-imported in Nitro.

/** Read single config value by key. Returns null when key does not exist. */
export async function getAppConfig(key: string): Promise<string | null> {
  const row = await prisma.appConfig.findUnique({
    where: { configKey: key },
    select: { configValue: true },
  })
  return row?.configValue ?? null
}

/** Insert or update a config value (upsert by config_key). */
export async function setAppConfig(key: string, value: string | null, isSecret = true) {
  await prisma.appConfig.upsert({
    where: { configKey: key },
    update: { configValue: value },
    create: {
      id: crypto.randomUUID(),
      configKey: key,
      configValue: value,
      dataType: 'string',
      isSecret,
      description: key,
    },
  })
}

/** All config keys → object (secrets excluded by default). */
export async function getAppConfigAll(includeSecrets = false): Promise<Record<string, string | null>> {
  const rows = await prisma.appConfig.findMany({
    select: { configKey: true, configValue: true, isSecret: true },
  })
  const out: Record<string, string | null> = {}
  for (const row of rows) {
    if (!includeSecrets && row.isSecret) continue
    out[row.configKey] = row.configValue ?? null
  }
  return out
}

/** Preflix auth (token + id_user) read from app_config. */
export async function getPreflixAuth(): Promise<{ idUser: string; token: string } | null> {
  const idUser = await getAppConfig('provider.preflix.id_user')
  const token = await getAppConfig('provider.preflix.token')
  if (!idUser || !token) return null
  return { idUser, token }
}
