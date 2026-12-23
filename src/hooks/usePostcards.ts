import { useEffect, useState } from 'react'
import { destinations } from '../data/destinations'
import { getPhoto } from '../services/indexedDB'
import type { TripMemory } from '../types/destination'

export interface Postcard {
  id: string
  destinationId: string
  destinationName: string
  month: number
  visitDate: string
  url: string
}

export const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']

export function usePostcards(memories: Record<string, TripMemory>) {
  const [postcards, setPostcards] = useState<Postcard[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    const objectUrls: string[] = []

    const loadPostcards = async () => {
      setPostcards([])
      setError('')
      const loaded: Postcard[] = []
      let missingPhoto = false

      try {
        const orderedDestinations = [...destinations].sort((a, b) => a.month - b.month)
        for (const destination of orderedDestinations) {
          const memory = memories[destination.id]
          for (const id of memory?.photoIds || []) {
            const blob = await getPhoto(id)
            if (!active) return
            if (!blob) {
              missingPhoto = true
              continue
            }
            const url = URL.createObjectURL(blob)
            objectUrls.push(url)
            loaded.push({
              id,
              destinationId: destination.id,
              destinationName: destination.name,
              month: destination.month,
              visitDate: memory.visitDate,
              url,
            })
          }
        }

        if (active) {
          setPostcards(loaded)
          if (missingPhoto) setError('No se encontraron algunas fotografías guardadas.')
        }
      } catch (cause) {
        console.error('No se pudieron cargar las postales', cause)
        if (active) setError('No se pudieron cargar las fotografías. Vuelve a intentarlo más tarde.')
      }
    }

    void loadPostcards()
    return () => {
      active = false
      objectUrls.forEach(URL.revokeObjectURL)
    }
  }, [memories])

  return { postcards, error }
}
