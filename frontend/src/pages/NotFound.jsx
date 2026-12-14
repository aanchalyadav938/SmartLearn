import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import Button from '../components/common/Button'
import Logo from '../components/common/Logo'
import { ROUTES } from '../constants'

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-white to-brand-50 px-4 py-10">
      <div className="w-full max-w-lg text-center">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <div className="card-shadow rounded-3xl border border-slate-100 bg-white px-8 py-12">
          <div className="mx-auto mb-5 inline-flex rounded-2xl bg-brand-50 p-3 text-brand-700">
            <Compass className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">Error 404</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Page not found</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            The page you are looking for does not exist or may have been moved. Return to the
            homepage or sign in to continue.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to={ROUTES.HOME}>
              <Button>Go Home</Button>
            </Link>
            <Link to={ROUTES.LOGIN}>
              <Button variant="secondary">Login</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
