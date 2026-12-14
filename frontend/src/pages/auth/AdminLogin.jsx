import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Shield } from 'lucide-react'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Logo from '../../components/common/Logo'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { ROUTES } from '../../constants'
import { required } from '../../utils/validators'

export default function AdminLogin() {
  const navigate = useNavigate()
  const { adminLogin, loading, user, getDashboardPath } = useAuth()
  const { pushToast } = useAppData()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  if (user) {
    return <Navigate to={getDashboardPath(user.role)} replace />
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {
      username: required(username, 'Username'),
      password: required(password, 'Password'),
    }
    setErrors(nextErrors)
    setFormError('')
    if (Object.values(nextErrors).some(Boolean)) return

    try {
      await adminLogin({ username, password })
      pushToast('Admin access granted', 'success')
      navigate(ROUTES.ADMIN.DASHBOARD, { replace: true })
    } catch (error) {
      setFormError(error.message || 'Unable to sign in')
      pushToast(error.message || 'Unable to sign in', 'error')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-brand-900 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <Logo light to={ROUTES.HOME} />
        </div>
        <div className="card-shadow rounded-3xl border border-white/10 bg-white p-6 sm:p-8">
          <div className="mb-4 inline-flex rounded-2xl bg-slate-900 p-3 text-white">
            <Shield className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Portal</h1>
          <p className="mt-1 text-sm text-slate-500">
            Administrator access for platform oversight and configuration.
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <Input
              label="Admin username"
              name="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              error={errors.username}
              placeholder="Enter admin username"
              autoComplete="username"
            />
            <div className="relative">
              <Input
                label="Password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                error={errors.password}
                placeholder="Enter password"
                autoComplete="current-password"
                className="pr-11"
              />
              <button
                type="button"
                className="absolute right-3 top-[38px] text-slate-400 hover:text-slate-600"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {formError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {formError}
              </div>
            )}

            <Button type="submit" className="w-full" loading={loading} size="lg">
              Sign in to Admin Portal
            </Button>
          </form>

          <div className="mt-6 border-t border-slate-100 pt-4 text-center">
            <Link to={ROUTES.HOME} className="text-sm font-medium text-slate-600 hover:text-brand-700">
              Back to homepage
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
