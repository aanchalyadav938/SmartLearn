import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from '../../components/common/Logo'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import { ROUTES } from '../../constants'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setMessage(
      'If an account exists for this email, password reset instructions will be sent. Please contact your administrator if you need help signing in.'
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <Logo />
        <h1 className="mt-6 text-2xl font-bold text-slate-900">Forgot password</h1>
        <p className="mt-2 text-sm text-slate-500">
          Enter your email address and we will help you reset your password.
        </p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            required
          />
          {message && (
            <div className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-sm text-sky-800">
              {message}
            </div>
          )}
          <Button type="submit" className="w-full">
            Send reset link
          </Button>
        </form>
        <Link
          to={ROUTES.LOGIN}
          className="mt-4 inline-block text-sm font-medium text-brand-700 hover:underline"
        >
          Back to login
        </Link>
      </div>
    </div>
  )
}
