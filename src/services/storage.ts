import type { TripMemory } from '../types/destination'
import { destinationIdAliases } from '../data/destinations'

export const STORAGE_KEY = 'doce-trips-v1'

export function loadMemories(): Record<string, TripMemory> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}

    const memories = JSON.parse(raw) as Record<string, TripMemory>
    let migrated = false
    const normalized = Object.entries(memories).reduce<Record<string, TripMemory>>((result, [oldId, memory]) => {
      const id = destinationIdAliases[oldId] || oldId
      if (id !== oldId) migrated = true
      result[id] = { ...memory, destinationId: id }
      return result
    }, {})

    if (migrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized))
    return normalized
  } catch {
    return {}
  }
}

export function saveMemories(memories: Record<string, TripMemory>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(memories))
}
