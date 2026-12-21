import { useEffect, useState } from 'react'
import type { TripMemory } from '../types/destination'
import { loadMemories, saveMemories } from '../services/storage'

export function useMemories() {
  const [memories, setMemories] = useState<Record<string, TripMemory>>(loadMemories)

  useEffect(() => saveMemories(memories), [memories])

  const update = (destinationId: string, patch: Partial<TripMemory>) => {
    setMemories(current => ({
      ...current,
      [destinationId]: {
        ...current[destinationId],
        ...patch,
        destinationId,
        status: patch.status ?? current[destinationId]?.status ?? 'pendiente',
        visitDate: patch.visitDate ?? current[destinationId]?.visitDate ?? '',
        notes: patch.notes ?? current[destinationId]?.notes ?? '',
        rating: patch.rating ?? current[destinationId]?.rating ?? 0,
        favorites: patch.favorites ?? current[destinationId]?.favorites ?? [],
        tasks: patch.tasks ?? current[destinationId]?.tasks ?? [],
        photoIds: patch.photoIds ?? current[destinationId]?.photoIds ?? [],
      },
    }))
  }

  return { memories, update }
}
