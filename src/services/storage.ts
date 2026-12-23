import type { TripMemory } from '../types/destination'
import { destinationIdAliases } from '../data/destinations'

export const STORAGE_KEY = 'doce-trips-v1'
const A_GUARDA_PLANNED_MIGRATION_KEY = 'doce-a-guarda-planned-v1'

export function loadMemories(): Record<string, TripMemory> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const memories = raw ? JSON.parse(raw) as Record<string, TripMemory> : {}
    let migrated = false
    const normalized = Object.entries(memories).reduce<Record<string, TripMemory>>((result, [oldId, memory]) => {
      const id = destinationIdAliases[oldId] || oldId
      if (id !== oldId) migrated = true
      result[id] = { ...memory, destinationId: id }
      return result
    }, {})

    const shouldMigrateAguarda = localStorage.getItem(A_GUARDA_PLANNED_MIGRATION_KEY) !== 'true'
    if (shouldMigrateAguarda) {
      const aGuardaMemory = normalized['a-guarda']
      normalized['a-guarda'] = {
        destinationId: 'a-guarda',
        status: 'planificada',
        visitDate: aGuardaMemory?.visitDate ?? '',
        notes: aGuardaMemory?.notes ?? '',
        rating: aGuardaMemory?.rating ?? 0,
        favorites: aGuardaMemory?.favorites ?? [],
        tasks: aGuardaMemory?.tasks ?? [],
        photoIds: aGuardaMemory?.photoIds ?? [],
      }
      migrated = true
    }

    if (migrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized))
    if (shouldMigrateAguarda) localStorage.setItem(A_GUARDA_PLANNED_MIGRATION_KEY, 'true')
    return normalized
  } catch {
    return {}
  }
}

export function saveMemories(memories: Record<string, TripMemory>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(memories))
}
