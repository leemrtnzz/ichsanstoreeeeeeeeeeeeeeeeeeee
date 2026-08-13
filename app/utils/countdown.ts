export function formatCountdown(targetIso: string, nowMs: number) {
    const diff = new Date(targetIso).getTime() - nowMs
    const pad = (n: number) => String(Math.max(n, 0)).padStart(2, '0')
    if (diff <= 0) return { hours: '00', minutes: '00', seconds: '00', expired: true }

    const totalSeconds = Math.floor(diff / 1000)
    return {
        hours: pad(Math.floor(totalSeconds / 3600)),
        minutes: pad(Math.floor((totalSeconds % 3600) / 60)),
        seconds: pad(totalSeconds % 60),
        expired: false,
    }
}