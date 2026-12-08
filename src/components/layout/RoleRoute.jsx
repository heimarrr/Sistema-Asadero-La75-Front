import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

const RoleRoute = ({ roles }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div
        role="status"
        aria-live="polite"
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          background: '#0b1220',
          color: '#aab3c5',
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          fontSize: '14px',
        }}
      >
        Cargando sesión...
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/" replace />
  }

  const role = Number(user.rol)

  return roles.includes(role) ? <Outlet /> : <Navigate to="/home" replace />
}

export default RoleRoute
