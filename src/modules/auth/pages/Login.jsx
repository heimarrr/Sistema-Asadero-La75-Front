import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { loginRequest } from '@/modules/auth/services/authService'
import { useAuth } from '@/context/AuthContext'
import toast from 'react-hot-toast'
import LoginForm from '@/modules/auth/components/LoginForm'
import '@/modules/auth/styles/login.css'

const getLoginErrorMessage = (error) => {
  if (!error?.response) {
    return 'No se pudo conectar con el servidor'
  }

  const { status, data } = error.response
  const serverMessage =
    typeof data?.message === 'string' && data.message ? data.message : null

  if (status === 401) {
    return serverMessage || 'Credenciales incorrectas'
  }

  if (status === 422) {
    const validationErrors = data?.errors

    if (validationErrors && typeof validationErrors === 'object') {
      const passwordError = validationErrors.password
      const passwordMessage = Array.isArray(passwordError)
        ? passwordError[0]
        : passwordError

      if (typeof passwordMessage === 'string' && passwordMessage) {
        return passwordMessage
      }

      const firstError = Object.values(validationErrors)
        .flatMap((value) => (Array.isArray(value) ? value : [value]))
        .find((value) => typeof value === 'string' && value)

      if (firstError) {
        return firstError
      }
    }

    return serverMessage || 'Revisa los datos ingresados'
  }

  return serverMessage || 'Ocurrió un error al iniciar sesión'
}

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const navigate = useNavigate()
  const { login } = useAuth()

  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const onSubmit = async (data) => {
    setLoading(true)

    try {
      const res = await loginRequest(data)

      login(res.access_token, res.user)

      toast.success('Bienvenido 🔥')

      navigate('/home')
    } catch (error) {
      toast.error(getLoginErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">🍗</div>

          <div className="login-title">Asadero La 75</div>

          <div className="login-sub">Inicia sesión para continuar</div>
        </div>

        <LoginForm
          register={register}
          errors={errors}
          handleSubmit={handleSubmit}
          onSubmit={onSubmit}
          loading={loading}
          showPass={showPass}
          setShowPass={setShowPass}
        />

        <div className="login-footer">Sistema interno • Asadero La 75</div>
      </div>
    </div>
  )
}

export default Login
