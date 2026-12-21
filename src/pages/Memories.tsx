import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Star, Trash2, Plus } from 'lucide-react'
import { destinations } from '../data/destinations'
import type { TripMemory } from '../types/destination'
import { deletePhoto, getPhoto, savePhoto } from '../services/indexedDB'

export default function Memories({ memories, update }: { memories: Record<string, TripMemory>; update: (id:string,patch:Partial<TripMemory>)=>void }) {
  const [urls, setUrls] = useState<Record<string,string>>({})
  const completed = destinations.filter(d => memories[d.id]?.status === 'completada')

  useEffect(() => {
    let active = true
    const load = async () => {
      const next: Record<string,string> = {}
      for (const d of completed) for (const id of memories[d.id]?.photoIds || []) {
        const blob = await getPhoto(id)
        if (blob) next[id] = URL.createObjectURL(blob)
      }
      if (active) setUrls(current => { Object.values(current).forEach(URL.revokeObjectURL); return next })
    }
    load()
    return () => { active=false }
  }, [memories])

  const addPhoto = async (destinationId: string, file: File) => {
    const id = `${destinationId}-${Date.now()}`
    await savePhoto(id, file)
    update(destinationId, { photoIds: [...(memories[destinationId]?.photoIds || []), id] })
  }
  const removePhoto = async (destinationId:string, photoId:string) => {
    await deletePhoto(photoId)
    update(destinationId,{photoIds:(memories[destinationId]?.photoIds||[]).filter(id=>id!==photoId)})
  }

  return (
    <div className="page">
      <header className="page-header"><p className="eyebrow">Álbum personal</p><h1>Recuerdos</h1><p>Las historias que guardamos de cada viaje.</p></header>
      {completed.length === 0 ? <div className="empty-state"><div>12</div><h2>La primera huella aún está por llegar</h2><p>Completa una escapada para abrir su recuerdo.</p><Link to="/calendar" className="button primary">Explorar destinos</Link></div> :
      <div className="memory-grid">{completed.map(d => {
        const memory=memories[d.id]
        return <article className="memory-card" key={d.id}>
          <div className="memory-cover">{memory.photoIds?.[0] && urls[memory.photoIds[0]] ? <img src={urls[memory.photoIds[0]]} alt={d.name}/> : <img src={d.image} alt={d.name}/>}</div>
          <div className="memory-body"><p className="eyebrow">{memory.visitDate || d.name}</p><h2>{d.name}</h2><div className="memory-rating">{[1,2,3,4,5].map(n=><Star key={n} size={14} fill={(memory.rating||0)>=n?'currentColor':'none'}/>)}</div><p>{memory.notes || 'Sin notas añadidas.'}</p>
          <div className="memory-photos">{memory.photoIds?.map(id=><div key={id} className="memory-thumb">{urls[id] && <img src={urls[id]} alt="Recuerdo"/>}<button onClick={()=>removePhoto(d.id,id)} aria-label="Eliminar foto"><Trash2 size={14}/></button></div>)}</div>
          <label className="add-photo"><Plus size={16}/> Añadir fotografía<input type="file" accept="image/*" onChange={e=>e.target.files?.[0] && addPhoto(d.id,e.target.files[0])}/></label></div>
        </article>
      })}</div>}
    </div>
  )
}
