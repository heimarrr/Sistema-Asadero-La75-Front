import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  Truck,
  Tag,
  Box,
  ReceiptText,
  ShoppingCart,
} from 'lucide-react'

// Fuente única de la navegación principal: la usan Sidebar y MobileNav.
export const mainNav = [
  { to: '/home', icon: LayoutDashboard, label: 'Dashboard', roles: [1, 2, 3] },
  { to: '/usuarios', icon: Users, label: 'Usuarios', roles: [1] },
  { to: '/roles', icon: ShieldCheck, label: 'Roles', roles: [1] },
  { to: '/proveedores', icon: Truck, label: 'Proveedores', roles: [1, 3] },
  { to: '/categorias', icon: Tag, label: 'Categorías', roles: [1, 3] },
  { to: '/productos', icon: Box, label: 'Productos', roles: [1, 2, 3] },
  { to: '/ventas', icon: ReceiptText, label: 'Ventas', roles: [1, 2] },
  { to: '/compras', icon: ShoppingCart, label: 'Compras', roles: [1, 3] },
]