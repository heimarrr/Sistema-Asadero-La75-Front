import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

const PrivateRoute = () => {
  const { token, loading } = useAuth()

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

  return token ? <Outlet /> : <Navigate to="/" replace />
}

export default PrivateRoute
