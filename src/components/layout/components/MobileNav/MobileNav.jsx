import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { X, LogOut } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { mainNav } from '../../navItems'

function MobileNav({ open, onClose, logout }) {
  const { pathname } = useLocation()
  const { user } = useAuth()
  const closeRef = useRef(null)
  const onCloseRef = useRef(onClose)

  const role = user?.rol != null ? Number(user.rol) : null
  const items = mainNav.filter((item) => item.roles.includes(role))

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return undefined

    const previouslyFocused = document.activeElement
    closeRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onCloseRef.current?.()
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus()
      }
    }
  }, [open])

  if (!open) return null

  return (
    <div
      className="mn-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose?.()
      }}
    >
      <aside
        className="mn-drawer"
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
      >
        <div className="mn-header">
          <div className="mn-brand">
            <span className="mn-logo" aria-hidden="true">🔥</span>
            <div>
              <p className="mn-brand-name">Asadero La 75</p>
              <p className="mn-brand-sub">Panel Admin</p>
            </div>
          </div>

          <button
            ref={closeRef}
            type="button"
            className="mn-close"
            onClick={onClose}
            aria-label="Cerrar menú"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav className="mn-nav" aria-label="Navegación principal">
          {items.map(({ to, icon: Icon, label }) => (
            <Link
              key={to}
              to={to}
              className={`mn-link ${pathname === to ? 'on' : ''}`}
              aria-current={pathname === to ? 'page' : undefined}
              onClick={onClose}
            >
              <Icon size={18} className="mn-ico" aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="mn-foot">
          <div className="mn-user">
            <strong>{user?.nombre || 'Usuario Anónimo'}</strong>
            <span>{user?.correo || 'sin-correo@correo.com'}</span>
          </div>

          <button
            type="button"
            className="mn-logout"
            onClick={() => {
              onClose?.()
              logout?.()
            }}
          >
            <LogOut size={17} aria-hidden="true" />
            Cerrar sesión
          </button>
        </div>
      </aside>
    </div>
  )
}

export default MobileNav