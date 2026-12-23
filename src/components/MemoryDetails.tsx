export default function MemoryDetails({ visitDate, notes }: { visitDate?: string; notes?: string }) {
  const details = [['Fecha', visitDate || 'Pendiente'], ['Comida', 'Pendiente'], ['Canción', 'Pendiente']]
  if (notes !== undefined) details.push(['Notas', notes || 'Pendiente'])

  return <dl className="memory-details">
    {details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
  </dl>
}
