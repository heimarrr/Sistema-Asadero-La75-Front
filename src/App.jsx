import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import RoleRoute from './components/layout/RoleRoute'
const Login = lazy(() => import('./modules/auth/pages/Login'))
const Usuarios = lazy(() => import('./modules/usuarios/pages/Usuarios'))
import PrivateRoute from './components/layout/PrivateRoute'
const Home = lazy(() => import('./pages/Home'))
import MainLayout from './components/layout/MainLayout'
const Roles = lazy(() => import('./modules/roles/pages/Roles'))
const Proveedores = lazy(() => import('./modules/proveedores/pages/Proveedores'))
const Categorias = lazy(() => import('./modules/categorias/pages/Categorias'))
const Productos = lazy(() => import('./modules/productos/pages/Productos'))
const Ventas = lazy(() => import('./modules/ventas/pages/Ventas'))
const NuevaVenta = lazy(() => import('./modules/ventas/pages/NuevaVenta'))
const Compras = lazy(() => import('./modules/compras/pages/Compras'))
const NuevaCompra = lazy(() => import('./modules/compras/pages/NuevaCompra'))

const PAGE_TITLES = {
  '/': 'Iniciar sesión',
  '/home': 'Dashboard',
  '/usuarios': 'Usuarios',
  '/roles': 'Roles',
  '/proveedores': 'Proveedores',
  '/categorias': 'Categorías',
  '/productos': 'Productos',
  '/ventas': 'Ventas',
  '/ventas/nueva': 'Nueva venta',
  '/compras': 'Compras',
  '/compras/nueva': 'Nueva compra',
}

function DocumentTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = `${PAGE_TITLES[pathname] || 'Panel'} · Asadero La 75`
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <DocumentTitle />

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: '10px',
            background: '#232633',
            color: '#e5e7eb',
            fontSize: '13.5px',
            border: '1px solid #2f3441',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
          },
          success: {
            iconTheme: {
              primary: '#4ade80',
              secondary: '#232633',
            },
          },
          error: {
            iconTheme: {
              primary: '#f87171',
              secondary: '#232633',
            },
          },
        }}
      />

      <Suspense fallback={<div className="pg-card">Cargando…</div>}>
        <Routes>
        <Route path="/" element={<Login />} />

        <Route element={<PrivateRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/home" element={<Home />} />

            {/* ADMIN */}
            <Route element={<RoleRoute roles={[1]} />}>
              <Route path="/usuarios" element={<Usuarios />} />
              <Route path="/roles" element={<Roles />} />
            </Route>

            {/* ADMIN + COMPRAS */}
            <Route element={<RoleRoute roles={[1, 3]} />}>
              <Route path="/proveedores" element={<Proveedores />} />
              <Route path="/categorias" element={<Categorias />} />
              <Route path="/compras" element={<Compras />} />
             
              <Route path="/compras/nueva" element={<NuevaCompra />} />
            </Route>

            {/* ADMIN + CAJERO */}
            <Route element={<RoleRoute roles={[1, 2]} />}>
              <Route path="/ventas" element={<Ventas />} />
              <Route path="/ventas/nueva" element={<NuevaVenta />} />
            </Route>

            <Route element={<RoleRoute roles={[1, 2, 3]} />}>
               <Route path="/productos" element={<Productos />} />
            </Route>
          </Route>
        </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
