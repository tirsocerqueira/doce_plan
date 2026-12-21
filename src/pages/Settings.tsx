import { useRef, useState } from 'react'
import { Download, Upload, ShieldCheck } from 'lucide-react'
import { exportBackup, isValidBackup } from '../services/export'
import { STORAGE_KEY } from '../services/storage'

export default function Settings() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [message,setMessage] = useState('')

  const importBackup = async (file: File) => {
    try {
      const value = JSON.parse(await file.text())
      if (!isValidBackup(value)) throw new Error('Formato de copia no válido')
      if (!confirm('¿Quieres sobrescribir los datos actuales con esta copia de seguridad?')) return
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value.memories))
      setMessage('Copia importada. Recarga la aplicación para ver los cambios.')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'No se pudo importar el archivo.')
    }
  }

  return (
    <div className="page settings-page">
      <header className="page-header"><p className="eyebrow">Tus datos</p><h1>Configuración</h1></header>
      <section className="settings-card">
        <div className="settings-icon"><ShieldCheck size={24}/></div>
        <div><h2>Datos guardados localmente</h2><p>Estados, fechas, notas y valoraciones se guardan en este navegador. Las fotografías se almacenan en IndexedDB. Exporta una copia periódicamente para evitar pérdidas.</p></div>
      </section>
      <section className="settings-actions">
        <button onClick={exportBackup}><Download size={20}/><div><strong>Exportar copia de seguridad</strong><small>Descargar todos los datos en JSON</small></div></button>
        <button onClick={() => inputRef.current?.click()}><Upload size={20}/><div><strong>Importar copia de seguridad</strong><small>Restaurar una copia anterior</small></div></button>
        <input ref={inputRef} type="file" accept="application/json,.json" hidden onChange={e=>e.target.files?.[0] && importBackup(e.target.files[0])}/>
      </section>
      {message && <p className="notice">{message}</p>}
    </div>
  )
}
