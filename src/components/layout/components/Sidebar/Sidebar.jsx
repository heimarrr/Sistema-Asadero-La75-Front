import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  Truck,
  Tag,
  Box,
  ReceiptText,
  ShoppingCart,
  LogOut,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import './Sidebar.css'

const mainNav = [
  { to: '/home', icon: LayoutDashboard, label: 'Dashboard', roles: [1, 2, 3] },
  { to: '/usuarios', icon: Users, label: 'Usuarios', roles: [1] },
  { to: '/roles', icon: ShieldCheck, label: 'Roles', roles: [1] },
  { to: '/proveedores', icon: Truck, label: 'Proveedores', roles: [1, 3] },
  { to: '/categorias', icon: Tag, label: 'Categorías', roles: [1, 3] },
  { to: '/productos', icon: Box, label: 'Productos', roles: [1, 2, 3] },
  { to: '/ventas', icon: ReceiptText, label: 'Ventas', roles: [1, 2] },
  { to: '/compras', icon: ShoppingCart, label: 'Compras', roles: [1, 3] },
]

export const Sidebar = ({ logout }) => {
  const { pathname } = useLocation()
  const { user } = useAuth()

  const role = user?.rol != null ? Number(user.rol) : null

  const filteredMainNav = mainNav.filter((item) => item.roles.includes(role))

  return (
    <aside className="sb">
      <div className="sb-logo">
        <div className="sb-logo-icon">🔥</div>
        <div>
          <p className="sb-brand">Asadero La 75</p>
          <p className="sb-sub">Panel Admin</p>
        </div>
      </div>

      <div className="sb-sep" />
      <p className="sb-lbl">Menú</p>

      <nav className="sb-nav">
        {filteredMainNav.map(({ to, icon: Icon, label }) => (
          <Link
            key={to}
            to={to}
            className={`sb-a ${pathname === to ? 'on' : ''}`}
          >
            <Icon size={17} className="sb-ico" />
            {label}
          </Link>
        ))}
      </nav>

      <div className="sb-foot">
        <div className="sb-user">
          <div className="sb-avatar">
            <img
              src={`https://api.dicebear.com/8.x/notionists/svg?seed=${user?.nombre || 'invitado'}`}
              alt="Avatar"
            />
          </div>
          <div>
            <p className="sb-uname">{user?.nombre || 'Usuario Anónimo'}</p>
            <p className="sb-uemail">{user?.correo || 'sin-correo@correo.com'}</p>
          </div>
        </div>

        <button type="button" className="sb-out" onClick={logout}>
          <LogOut size={17} />
          Cerrar sesión
        </button>
      </div>
    </aside>
  )
}
