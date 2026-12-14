import { Link, NavLink, Outlet } from 'react-router-dom'
import Logo from '../components/common/Logo'
import Button from '../components/common/Button'
import { useAuth } from '../context/AuthContext'
import { ROUTES } from '../constants'
import { classNames } from '../utils/format'

const links = [
  { to: ROUTES.HOME, label: 'Home' },
  { to: ROUTES.COURSES, label: 'Courses' },
  { to: ROUTES.ABOUT, label: 'About' },
]

export default function PublicLayout() {
  const { user, getDashboardPath } = useAuth()

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  classNames(
                    'rounded-lg px-3 py-2 text-sm font-medium',
                    isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50'
                  )
                }
                end={link.to === '/'}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            {user ? (
              <Link to={getDashboardPath(user.role)}>
                <Button>Go to Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link to={ROUTES.LOGIN} className="hidden sm:block">
                  <Button variant="secondary">Login</Button>
                </Link>
                <Link to={ROUTES.REGISTER}>
                  <Button>Get Started</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
      <Outlet />
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 max-w-md text-sm text-slate-500">
              Smart Learn is a centralized learning platform for students, teachers and
              administrators.
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">Explore</p>
            <div className="mt-3 space-y-2 text-sm text-slate-600">
              <Link to={ROUTES.COURSES} className="block hover:text-brand-700">
                Courses
              </Link>
              <Link to={ROUTES.ABOUT} className="block hover:text-brand-700">
                About
              </Link>
              <Link to={ROUTES.LOGIN} className="block hover:text-brand-700">
                Login
              </Link>
            </div>
          </div>
          <div>
            <p className="font-semibold text-slate-900">Portals</p>
            <div className="mt-3 space-y-2 text-sm text-slate-600">
              <Link to={ROUTES.LOGIN} className="block hover:text-brand-700">
                Student / Teacher Login
              </Link>
              <Link to={ROUTES.ADMIN_LOGIN} className="block hover:text-brand-700">
                Admin Portal
              </Link>
              <Link to={ROUTES.REGISTER} className="block hover:text-brand-700">
                Register
              </Link>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200 px-4 py-4 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Smart Learn · Learn. Grow. Achieve.
        </div>
      </footer>
    </div>
  )
}
