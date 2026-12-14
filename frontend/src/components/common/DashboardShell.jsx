import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import NotificationDropdown from './NotificationDropdown'
import ProfileDropdown from './ProfileDropdown'
import ConfirmDialog from './ConfirmDialog'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { useLogoutConfirm } from '../../hooks/useLogoutConfirm'
import { classNames } from '../../utils/format'

export default function DashboardShell({
  title,
  navItems,
  notificationsLink,
  profileTo,
  settingsTo,
  children,
}) {
  const { user } = useAuth()
  const { data, markAllNotificationsRead, pushToast } = useAppData()
  const logoutState = useLogoutConfirm()
  const [mobileOpen, setMobileOpen] = useState(false)

  const notifications = data.notifications.filter((item) => item.userId === user?.userId)

  return (
    <div className="min-h-screen bg-surface">
      <div className="flex min-h-screen">
        <aside
          className={classNames(
            'fixed inset-y-0 left-0 z-40 w-72 transform bg-navy-900 text-slate-200 transition lg:static lg:translate-x-0',
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
            <Logo to="/" light />
            <button type="button" className="lg:hidden" onClick={() => setMobileOpen(false)}>
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="sidebar-scroll h-[calc(100vh-4rem)] space-y-1 overflow-y-auto px-3 py-4">
            {navItems.map((item) =>
              item.divider ? (
                <div key={item.label} className="px-3 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {item.label}
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    classNames(
                      'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition',
                      isActive
                        ? 'bg-brand-600 text-white'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    )
                  }
                >
                  {item.icon && <item.icon className="h-4 w-4 shrink-0" />}
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span className="rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] text-amber-200">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              )
            )}
            <button
              type="button"
              onClick={logoutState.requestLogout}
              className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-300 hover:bg-red-500/10"
            >
              Logout
            </button>
          </nav>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
            <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="rounded-xl border border-slate-200 p-2 lg:hidden"
                  onClick={() => setMobileOpen(true)}
                >
                  <Menu className="h-4 w-4" />
                </button>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{title}</p>
                  <p className="hidden text-xs text-slate-500 sm:block">Smart Learn</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <NotificationDropdown
                  notifications={notifications}
                  linkTo={notificationsLink}
                  onMarkAllRead={() => {
                    markAllNotificationsRead(user.userId)
                    pushToast('All notifications marked as read', 'success')
                  }}
                />
                <ProfileDropdown
                  user={user}
                  profileTo={profileTo}
                  settingsTo={settingsTo}
                  onLogout={logoutState.requestLogout}
                />
              </div>
            </div>
          </header>
          <main className="flex-1 px-4 py-6 sm:px-6">{children}</main>
          <footer className="border-t border-slate-200 px-6 py-4 text-xs text-slate-500">
            Smart Learn ·{' '}
            <Link to="/" className="text-brand-700 hover:underline">
              Back to homepage
            </Link>
          </footer>
        </div>
      </div>

      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden"
          aria-label="Close sidebar"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <ConfirmDialog
        open={logoutState.open}
        title="Confirm logout"
        message="Are you sure you want to log out of Smart Learn?"
        confirmLabel="Logout"
        onCancel={logoutState.cancelLogout}
        onConfirm={logoutState.confirmLogout}
      />
    </div>
  )
}
