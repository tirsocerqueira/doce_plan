import { NavLink, Outlet } from 'react-router-dom'
const nav = [
  { to: '/', label: 'Inicio' },
  { to: '/calendar', label: 'Escapadas' },
  { to: '/map', label: 'Mapa' },
  { to: '/passport', label: 'Pasaporte' },
  { to: '/memories', label: 'Diario' },
  { to: '/rules', label: 'Normas' },
]

export default function Layout() {
  return (
    <div className="app-shell">
      <header className="masthead">
        <NavLink to="/" className="brand" aria-label="DOCE inicio">
          <span>DOCE</span><small>GALICIA & NORTE DE PORTUGAL</small>
        </NavLink>
        <nav className="main-nav" aria-label="Navegación principal">
          {nav.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <NavLink to="/settings" className={({ isActive }) => `nav-item settings ${isActive ? 'active' : ''}`}>
          <span>Ajustes</span>
        </NavLink>
      </header>
      <main className="main-content"><Outlet /></main>
      <nav className="bottom-nav" aria-label="Navegación principal">
        {nav.map(({ to, label }) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => isActive ? 'active' : ''}>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
