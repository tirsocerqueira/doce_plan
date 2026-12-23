const rules = [
  {
    number: '01',
    note: 'Pacto innegociable',
    text: 'No vale decir: «No me apetece».',
    className: 'rule-promise',
  },
  {
    number: '02',
    note: 'Antes de salir',
    text: 'Preparar una playlist para cada aventura y descubrir un artista nuevo en cada escapada.',
    className: 'rule-music',
  },
  {
    number: '03',
    note: 'En cada lugar',
    text: 'Hacer una foto analógica en cada destino.',
    className: 'rule-photo',
  },
  {
    number: '04',
    note: 'Para recordar',
    text: 'Guardar un recuerdo de cada destino: conchas, una hoja, una entrada…',
    className: 'rule-memory',
  },
]

export default function Rules() {
  return (
    <div className="page rules-page">
      <header className="page-header">
        <p className="eyebrow">El acuerdo</p>
        <h1>Instrucciones</h1>
        <p>Seguir estas instrucciones en cada escapada.</p>
      </header>
      <ol className="rules-list">
        {rules.map(rule => (
          <li className={`rule ${rule.className}`} key={rule.number}>
            <span className="rule-number">{rule.number}</span>
            <div className="rule-copy">
              <p className="eyebrow">{rule.note}</p>
              <h2>{rule.text}</h2>
            </div>
            <span className="rule-mark" aria-hidden="true">DOCE / {rule.number}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
