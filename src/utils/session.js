const TOKEN_KEY = 'token'
const USER_KEY = 'user'

export const getStoredToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY) || null
  } catch {
    return null
  }
}

export const getStoredUser = () => {
  try {
    const rawUser = localStorage.getItem(USER_KEY)

    if (!rawUser) {
      return null
    }

    const user = JSON.parse(rawUser)

    if (!user || typeof user !== 'object' || Array.isArray(user)) {
      return null
    }

    return user
  } catch {
    return null
  }
}

export const setSession = (token, user) => {
  try {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token)
    } else {
      localStorage.removeItem(TOKEN_KEY)
    }

    if (user && typeof user === 'object' && !Array.isArray(user)) {
      localStorage.setItem(USER_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(USER_KEY)
    }
  } catch (error) {
    console.error('No se pudo guardar la sesión:', error)
  }
}

export const clearSession = () => {
  try {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  } catch (error) {
    console.error('No se pudo limpiar la sesión:', error)
  }
}
