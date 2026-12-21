const rules = [
  {
    number: '01',
    note: 'Antes de salir',
    text: 'Una lista de música para cada aventura.',
    className: 'rule-music',
  },
  {
    number: '02',
    note: 'En cada lugar',
    text: 'Una foto analógica en cada lugar que visitemos.',
    className: 'rule-photo',
  },
  {
    number: '03',
    note: 'Pacto innegociable',
    text: 'No vale decir: «Este finde no me apetece».',
    className: 'rule-promise',
  },
]

export default function Rules() {
  return (
    <div className="page rules-page">
      <header className="page-header">
        <p className="eyebrow">El acuerdo</p>
        <h1>Normas</h1>
        <p>Tres pequeñas reglas para que cada escapada tenga su propia historia.</p>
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
