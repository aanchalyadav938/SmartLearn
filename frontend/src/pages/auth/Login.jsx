import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Logo from '../../components/common/Logo'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { ROLES, ROUTES } from '../../constants'
import { required } from '../../utils/validators'
import { classNames } from '../../utils/format'

export default function Login() {
  const navigate = useNavigate()
  const { login, loading, rememberedUsername, user, getDashboardPath } = useAuth()
  const { pushToast } = useAppData()
  const [role, setRole] = useState(ROLES.STUDENT)
  const [username, setUsername] = useState(rememberedUsername || '')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(Boolean(rememberedUsername))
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
      const session = await login({ username, password, role, remember })
      pushToast(`Welcome back, ${session.displayName}`, 'success')
      navigate(getDashboardPath(session.role), { replace: true })
    } catch (error) {
      setFormError(error.message || 'Unable to sign in')
      pushToast(error.message || 'Unable to sign in', 'error')
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-slate-900 lg:flex lg:flex-col lg:justify-between lg:p-10">
        <div className="pointer-events-none absolute -left-10 top-24 h-64 w-64 rounded-full bg-brand-400/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-10 right-0 h-72 w-72 rounded-full bg-indigo-300/10 blur-3xl" />
        <Logo light />
        <div className="relative max-w-md">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-200">
            Welcome back
          </p>
          <h1 className="mt-3 text-4xl font-bold text-white">
            Continue learning with Smart Learn
          </h1>
          <p className="mt-4 text-sm leading-7 text-brand-100">
            Sign in as a student or teacher to access your personalized dashboard, courses and
            progress tools.
          </p>
          <div className="mt-8 space-y-3 text-sm text-brand-50">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              Track lessons, quizzes and certificates from one place.
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              Teachers can manage courses, assessments and learner engagement.
            </div>
          </div>
        </div>
        <p className="relative text-xs text-brand-200">Learn. Grow. Achieve.</p>
      </div>

      <div className="flex items-center justify-center bg-slate-50 px-4 py-10">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          <div className="card-shadow rounded-3xl border border-slate-100 bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-slate-900">Sign in</h2>
            <p className="mt-1 text-sm text-slate-500">
              Choose your role and enter your username and password.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1">
              {[
                { value: ROLES.STUDENT, label: 'Student' },
                { value: ROLES.TEACHER, label: 'Teacher' },
              ].map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setRole(tab.value)}
                  className={classNames(
                    'rounded-xl px-3 py-2.5 text-sm font-semibold transition',
                    role === tab.value
                      ? 'bg-white text-brand-700 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <Input
                label="Username"
                name="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                error={errors.username}
                placeholder="Enter username"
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

              <div className="flex items-center justify-between gap-3 text-sm">
                <label className="inline-flex items-center gap-2 text-slate-600">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                    className="rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                  />
                  Remember username
                </label>
                <Link to={ROUTES.FORGOT_PASSWORD} className="font-medium text-brand-700 hover:underline">
                  Forgot password?
                </Link>
              </div>

              {formError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                  {formError}
                </div>
              )}

              <Button type="submit" className="w-full" loading={loading} size="lg">
                Sign in as {role === ROLES.STUDENT ? 'Student' : 'Teacher'}
              </Button>
            </form>

            <p className="mt-5 text-center text-sm text-slate-500">
              New here?{' '}
              <Link to={ROUTES.REGISTER} className="font-semibold text-brand-700 hover:underline">
                Create an account
              </Link>
            </p>
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            Administrator?{' '}
            <Link to={ROUTES.ADMIN_LOGIN} className="font-semibold text-brand-700 hover:underline">
              Open admin portal
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
