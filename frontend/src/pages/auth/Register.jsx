import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Logo from '../../components/common/Logo'
import Select from '../../components/common/Select'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import * as authService from '../../services/authService'
import { ROLES, ROUTES } from '../../constants'
import { isEmail, minLength, passwordsMatch, required } from '../../utils/validators'

const initialForm = {
  fullName: '',
  email: '',
  username: '',
  password: '',
  confirmPassword: '',
  role: ROLES.STUDENT,
  department: '',
}

export default function Register() {
  const { user, getDashboardPath } = useAuth()
  const { pushToast } = useAppData()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  if (user) {
    return <Navigate to={getDashboardPath(user.role)} replace />
  }

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {
      fullName: required(form.fullName, 'Full name'),
      email: required(form.email, 'Email') || isEmail(form.email),
      username: required(form.username, 'Username') || minLength(form.username, 3, 'Username'),
      password: required(form.password, 'Password') || minLength(form.password, 8, 'Password'),
      confirmPassword:
        required(form.confirmPassword, 'Confirm password') ||
        passwordsMatch(form.password, form.confirmPassword),
      role: required(form.role, 'Role'),
      department: required(form.department, 'Department'),
    }
    setErrors(nextErrors)
    setSuccessMessage('')
    if (Object.values(nextErrors).some(Boolean)) return

    setLoading(true)
    try {
      const result = await authService.registerDemo(form)
      setSuccessMessage(result.message)
      pushToast('Registration completed', 'success')
      setForm(initialForm)
    } catch (error) {
      pushToast(error.message || 'Registration failed', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-white to-brand-50 px-4 py-10">
      <div className="w-full max-w-2xl">
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>
        <div className="card-shadow rounded-3xl border border-slate-100 bg-white p-6 sm:p-8">
          <h1 className="text-2xl font-bold text-slate-900">Create your account</h1>
          <p className="mt-1 text-sm text-slate-500">
            Create a student or teacher account to get started with Smart Learn.
          </p>

          <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
            <Input
              label="Full name"
              name="fullName"
              value={form.fullName}
              onChange={(event) => updateField('fullName', event.target.value)}
              error={errors.fullName}
              placeholder="Your full name"
            />
            <Input
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={(event) => updateField('email', event.target.value)}
              error={errors.email}
              placeholder="you@example.com"
            />
            <Input
              label="Username"
              name="username"
              value={form.username}
              onChange={(event) => updateField('username', event.target.value)}
              error={errors.username}
              placeholder="Choose a username"
            />
            <Select
              label="Role"
              name="role"
              value={form.role}
              onChange={(event) => updateField('role', event.target.value)}
              error={errors.role}
              options={[
                { value: ROLES.STUDENT, label: 'Student' },
                { value: ROLES.TEACHER, label: 'Teacher' },
              ]}
            />
            <Input
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={(event) => updateField('password', event.target.value)}
              error={errors.password}
              placeholder="At least 8 characters"
            />
            <Input
              label="Confirm password"
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={(event) => updateField('confirmPassword', event.target.value)}
              error={errors.confirmPassword}
              placeholder="Re-enter password"
            />
            <div className="sm:col-span-2">
              <Input
                label="Department"
                name="department"
                value={form.department}
                onChange={(event) => updateField('department', event.target.value)}
                error={errors.department}
                placeholder="Computer Science"
              />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" className="w-full" loading={loading} size="lg">
                Create account
              </Button>
            </div>
          </form>

          {successMessage && (
            <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              {successMessage}
            </div>
          )}

          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link to={ROUTES.LOGIN} className="font-semibold text-brand-700 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
