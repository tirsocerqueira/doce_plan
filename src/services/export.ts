import { STORAGE_KEY } from './storage'

export function exportBackup() {
  const memories = localStorage.getItem(STORAGE_KEY) || '{}'
  const blob = new Blob([JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), memories: JSON.parse(memories) }, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `doce-copia-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export function isValidBackup(value: unknown): value is { version: number; memories: Record<string, unknown> } {
  if (!value || typeof value !== 'object') return false
  const candidate = value as Record<string, unknown>
  return candidate.version === 1 && !!candidate.memories && typeof candidate.memories === 'object'
}
