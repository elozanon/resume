const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 15

const hits = new Map<string, number[]>()

export function checkRateLimit(identifier: string): { allowed: boolean; retryAfterSeconds?: number } {
  const now = Date.now()
  const windowStart = now - WINDOW_MS

  // Opportunistic cleanup keeps the map from growing unbounded without a setInterval.
  for (const [key, timestamps] of hits) {
    const recent = timestamps.filter((t) => t > windowStart)
    if (recent.length === 0) {
      hits.delete(key)
    } else if (recent.length !== timestamps.length) {
      hits.set(key, recent)
    }
  }

  const timestamps = (hits.get(identifier) ?? []).filter((t) => t > windowStart)

  if (timestamps.length >= MAX_REQUESTS) {
    const retryAfterSeconds = Math.ceil((timestamps[0] + WINDOW_MS - now) / 1000)
    return { allowed: false, retryAfterSeconds }
  }

  timestamps.push(now)
  hits.set(identifier, timestamps)
  return { allowed: true }
}
