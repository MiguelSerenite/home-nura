import { createInterface } from 'node:readline'

const rows = new Map()
const pattern = /\[amazon-creators\] getItems market=(fr|it) hour=(\d{4}-\d{2}-\d{2}T\d{2}:00Z) calls=1 http200=([01]) http429=([01]) status=\d{1,3}\b/g

// Accept log text or newline-delimited JSON from Vercel without retaining it.
for await (const line of createInterface({ input: process.stdin })) {
  for (const [, market, hour, ok, limited] of line.matchAll(pattern)) {
    const key = `${hour} ${market}`
    const row = rows.get(key) ?? { calls: 0, ok: 0, limited: 0 }
    row.calls++
    row.ok += Number(ok)
    row.limited += Number(limited)
    rows.set(key, row)
  }
}

for (const [key, { calls, ok, limited }] of [...rows].sort(([a], [b]) => a.localeCompare(b))) {
  const rate = (100 * limited / calls).toFixed(1)
  const alert = limited * 10 > calls ? ' · ALERTE taux 429 > 10 %' : ''
  console.log(`${key} · appels ${calls} · HTTP 200 ${ok} · HTTP 429 ${limited} (${rate} %)${alert}`)
}
