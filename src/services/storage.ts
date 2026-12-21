import type { TripMemory } from '../types/destination'

export const STORAGE_KEY = 'doce-trips-v1'

export function loadMemories(): Record<string, TripMemory> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export function saveMemories(memories: Record<string, TripMemory>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(memories))
}
