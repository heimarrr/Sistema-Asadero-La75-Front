import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { getMe, logoutRequest } from '@/modules/auth/services/authService'
import { resetSessionRedirectFlag } from '@/api/api'
import {
  clearSession,
  getStoredToken,
  getStoredUser,
  setSession,
} from '@/utils/session'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => getStoredToken())
  const [user, setUser] = useState(() => (token ? getStoredUser() : null))
  const [loading, setLoading] = useState(() => Boolean(token))
  const [forbidden, setForbidden] = useState(false)

  useEffect(() => {
    const handleForbidden = () => {
      setForbidden(true)
      toast.error('Acceso denegado para esta operación')
    }

    window.addEventListener('api:forbidden', handleForbidden)

    return () => window.removeEventListener('api:forbidden', handleForbidden)
  }, [])

  useEffect(() => {
    const storedToken = getStoredToken()

    if (!storedToken) {
      setLoading(false)
      return undefined
    }

    let cancelled = false

    const loadSession = async () => {
      try {
        const currentUser = await getMe()

        if (cancelled) return

        setToken(storedToken)
        setUser(currentUser)
        setSession(storedToken, currentUser)
      } catch (error) {
        if (cancelled) return

        // C3: solo 401/403 significa sesión inválida. Un fallo de red, 5xx o timeout
        // no debe deslogar a un usuario que conserva un token válido.
        const status = error?.response?.status

        if (status === 401 || status === 403) {
          clearSession()
          setToken(null)
          setUser(null)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadSession()

    return () => {
      cancelled = true
    }
  }, [])

  const login = useCallback((newToken, newUser) => {
    // C2: tras iniciar sesión, cualquier 401 posterior debe volver a redirigir.
    resetSessionRedirectFlag()
    setSession(newToken, newUser)
    setToken(newToken)
    setUser(newUser)
    setLoading(false)
    setForbidden(false)
  }, [])

  const clearForbidden = useCallback(() => setForbidden(false), [])

  const logout = useCallback(async () => {
    try {
      await logoutRequest()
    } catch {
      // El cierre de sesión local debe completarse aunque el servidor falle.
    } finally {
      clearSession()
      setToken(null)
      setUser(null)
      setLoading(false)
      setForbidden(false)
    }
  }, [])

  const value = useMemo(
    () => ({ user, token, loading, forbidden, clearForbidden, login, logout }),
    [user, token, loading, forbidden, clearForbidden, login, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider')
  }

  return context
}
