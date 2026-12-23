import { useEffect, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { deletePhoto, getPhoto, savePhoto } from '../services/indexedDB'
import type { Destination, TripMemory } from '../types/destination'

export default function MemoryPhotos({ destination, memory, update }: { destination: Destination; memory: TripMemory; update: (id: string, patch: Partial<TripMemory>) => void }) {
  const [urls, setUrls] = useState<Record<string, string>>({})
  const [photoError, setPhotoError] = useState('')

  useEffect(() => {
    let active = true
    const next: Record<string, string> = {}
    const load = async () => {
      setUrls({})
      setPhotoError('')
      try {
        let missingPhoto = false
        for (const photoId of memory.photoIds || []) {
          const blob = await getPhoto(photoId)
          if (!active) return
          if (blob) next[photoId] = URL.createObjectURL(blob)
          else missingPhoto = true
        }
        if (active) {
          setUrls(next)
          if (missingPhoto) setPhotoError('No se encontraron algunas fotografías guardadas.')
        }
      } catch (error) {
        console.error('No se pudieron cargar las fotografías', error)
        if (active) setPhotoError('No se pudieron cargar las fotografías. Vuelve a intentarlo más tarde.')
      }
    }
    load()
    return () => { active = false; Object.values(next).forEach(URL.revokeObjectURL) }
  }, [memory.photoIds])

  const addPhoto = async (file: File) => {
    const photoId = `${destination.id}-${Date.now()}`
    try {
      await savePhoto(photoId, file)
      update(destination.id, { photoIds: [...(memory.photoIds || []), photoId] })
      setPhotoError('')
    } catch (error) {
      console.error('No se pudo guardar la fotografía', error)
      setPhotoError('No se pudo guardar la fotografía. Vuelve a intentarlo.')
    }
  }

  const removePhoto = async (photoId: string) => {
    try {
      await deletePhoto(photoId)
      update(destination.id, { photoIds: (memory.photoIds || []).filter(existingId => existingId !== photoId) })
      setPhotoError('')
    } catch (error) {
      console.error('No se pudo eliminar la fotografía', error)
      setPhotoError('No se pudo eliminar la fotografía. Vuelve a intentarlo.')
    }
  }

  return <div className="memory-detail-gallery">
    <h3>Fotografías</h3>
    <div className="memory-detail-photos">{memory.photoIds?.map((photoId, index) => <div key={photoId} className="memory-detail-photo">
      {urls[photoId] && <img src={urls[photoId]} alt={`Fotografía ${index + 1} de ${destination.name}`}/>}
      <button type="button" onClick={() => removePhoto(photoId)} aria-label={`Eliminar fotografía ${index + 1}`}><Trash2 size={16}/></button>
    </div>)}</div>
    <label className="add-photo"><Plus size={16}/> Añadir fotografía<input type="file" accept="image/*" onChange={event => {
      const file = event.target.files?.[0]
      if (file) void addPhoto(file)
      event.target.value = ''
    }}/></label>
    {photoError && <p role="alert">{photoError}</p>}
  </div>
}
