import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { AppDataProvider, useAppData } from './context/AppDataContext'
import AppRoutes from './routes/AppRoutes'
import ToastViewport from './components/common/Toast'

function AppToasts() {
  const { toasts, dismissToast } = useAppData()
  return <ToastViewport toasts={toasts} onDismiss={dismissToast} />
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppDataProvider>
          <AppRoutes />
          <AppToasts />
        </AppDataProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
