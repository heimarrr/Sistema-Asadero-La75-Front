import { Component } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error no controlado en la aplicación:', error, errorInfo)
  }

  handleReload = () => {
    window.location.reload()
  }

  handleGoHome = () => {
    window.location.assign('/')
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            padding: '24px',
            background: '#0b1220',
            color: '#e5e7eb',
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '440px',
              padding: '32px',
              borderRadius: '16px',
              border: '1px solid #1f2a44',
              background: '#111c33',
              textAlign: 'center',
              boxShadow: '0 18px 40px rgba(0, 0, 0, 0.35)',
            }}
          >
            <div style={{ fontSize: '42px', lineHeight: 1 }} aria-hidden="true">
              ⚠️
            </div>

            <h1 style={{ margin: '16px 0 8px', fontSize: '1.35rem', color: '#fff' }}>
              Algo salió mal
            </h1>

            <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.6, color: '#aab3c5' }}>
              Ocurrió un error inesperado en la aplicación. Puedes recargar la página
              o volver al inicio para continuar.
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '10px',
                marginTop: '24px',
              }}
            >
              <button
                type="button"
                onClick={this.handleReload}
                style={{
                  padding: '10px 18px',
                  border: 'none',
                  borderRadius: '9px',
                  background: '#4f8cff',
                  color: '#fff',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Recargar página
              </button>

              <button
                type="button"
                onClick={this.handleGoHome}
                style={{
                  padding: '10px 18px',
                  border: '1px solid #2b3a5f',
                  borderRadius: '9px',
                  background: 'transparent',
                  color: '#e5e7eb',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Volver al inicio
              </button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
