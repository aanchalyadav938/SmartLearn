import { Bell } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatDateTime } from '../../utils/format'
import Button from './Button'

export default function NotificationDropdown({
  notifications = [],
  linkTo,
  onMarkAllRead,
}) {
  const [open, setOpen] = useState(false)
  const unread = notifications.filter((item) => !item.read).length

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="relative rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50"
        aria-label="Notifications"
      >
        <Bell className="h-4 w-4" />
        {unread > 0 && (
          <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white">
            {unread}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 z-40 mt-2 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <p className="text-sm font-semibold text-slate-900">Notifications</p>
            <Button variant="ghost" size="sm" onClick={onMarkAllRead}>
              Mark all read
            </Button>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className={`border-b border-slate-50 px-4 py-3 ${item.read ? 'bg-white' : 'bg-brand-50/40'}`}
              >
                <p className="text-sm font-medium text-slate-900">{item.title}</p>
                <p className="mt-1 text-xs text-slate-500">{item.message}</p>
                <p className="mt-1 text-[11px] text-slate-400">{formatDateTime(item.createdAt)}</p>
              </div>
            ))}
            {!notifications.length && (
              <p className="px-4 py-8 text-center text-sm text-slate-500">No notifications</p>
            )}
          </div>
          {linkTo && (
            <Link
              to={linkTo}
              onClick={() => setOpen(false)}
              className="block px-4 py-3 text-center text-sm font-medium text-brand-700 hover:bg-slate-50"
            >
              View all
            </Link>
          )}
        </div>
      )}
    </div>
  )
}
