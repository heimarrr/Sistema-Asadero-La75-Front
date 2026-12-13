import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/variables.css'
import './styles/global.css'
import './styles/components/table.css'
import './styles/components/modal.css'
import './components/layout/MainLayout.css'
import './components/layout/components/Navbar/Navbar.css'
import './components/layout/components/Sidebar/Sidebar.css'
import './modules/auth/styles/login.css'
import './pages/home.css'
import './components/ui/operation/operation.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import ErrorBoundary from './components/common/ErrorBoundary.jsx'

createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <AuthProvider>
      <App />
    </AuthProvider>
  </ErrorBoundary>
)