import { NavLink, Outlet } from 'react-router-dom'
import { BookOpen, CalendarDays, ChartNoAxesColumn, GraduationCap, House, Moon, Settings, Sun } from 'lucide-react'
import { useProgress } from '../store/progress'
import { useEffect } from 'react'

const links = [
  { to: '/', label: 'Inicio', icon: House },
  { to: '/calendario', label: 'Calendario', icon: CalendarDays },
  { to: '/vocabulario', label: 'Palabras', icon: BookOpen },
  { to: '/progreso', label: 'Progreso', icon: ChartNoAxesColumn },
  { to: '/examen', label: 'Examen', icon: GraduationCap },
  { to: '/ajustes', label: 'Ajustes', icon: Settings },
]

export function Layout() {
  const theme = useProgress((state) => state.settings.theme)
  const setSettings = useProgress((state) => state.setSettings)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink to="/" className="brand">
          <span className="brand-mark">M</span>
          <span>
            <strong className="display">Plan B1</strong>
            <div className="muted">Mafe · PET 2027</div>
          </span>
        </NavLink>
        <button
          className="icon-btn"
          type="button"
          aria-label="Cambiar tema"
          onClick={() => setSettings({ theme: theme === 'light' ? 'dark' : 'light' })}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
      </header>
      <main className="page">
        <Outlet />
      </main>
      <nav className="bottom-nav">
        {links.map((link) => {
          const Icon = link.icon
          return (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              <Icon size={18} />
              {link.label}
            </NavLink>
          )
        })}
      </nav>
    </div>
  )
}
