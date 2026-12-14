import {
  Bell,
  BookOpen,
  ClipboardList,
  Megaphone,
  CheckCheck,
  GraduationCap,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Badge from '../../components/common/Badge'
import EmptyState from '../../components/common/EmptyState'
import { formatDateTime, classNames } from '../../utils/format'

const typeMeta = {
  lesson: { icon: BookOpen, tone: 'brand' },
  quiz: { icon: ClipboardList, tone: 'info' },
  announcement: { icon: Megaphone, tone: 'warning' },
  completion: { icon: GraduationCap, tone: 'success' },
  enrollment: { icon: BookOpen, tone: 'brand' },
  discussion: { icon: Bell, tone: 'slate' },
}

export default function Notifications() {
  const { user } = useAuth()
  const { data, markNotificationRead, markAllNotificationsRead } = useAppData()

  const notifications = data.notifications
    .filter((item) => item.userId === user?.userId)
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))

  const unreadCount = notifications.filter((item) => !item.read).length

  return (
    <div>
      <PageHeader
        title="Notifications"
        subtitle="Stay updated on lessons, quizzes, and course announcements."
        actions={
          <Button
            variant="secondary"
            disabled={unreadCount === 0}
            onClick={() => markAllNotificationsRead(user?.userId)}
          >
            <CheckCheck className="h-4 w-4" /> Mark all read
          </Button>
        }
      />

      {notifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="You're all caught up"
          description="New notifications will appear here as your courses progress."
        />
      ) : (
        <div className="space-y-3">
          {notifications.map((item) => {
            const meta = typeMeta[item.type] || { icon: Bell, tone: 'slate' }
            const Icon = meta.icon
            return (
              <div
                key={item.id}
                className={classNames(
                  'card-shadow flex flex-col gap-3 rounded-2xl border bg-white p-4 sm:flex-row sm:items-start sm:justify-between',
                  item.read ? 'border-slate-100' : 'border-brand-200 bg-brand-50/30'
                )}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={classNames(
                      'rounded-xl p-2.5',
                      item.read ? 'bg-slate-100 text-slate-500' : 'bg-brand-100 text-brand-700'
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-900">{item.title}</h3>
                      {!item.read && <Badge tone="brand">New</Badge>}
                      <Badge tone={meta.tone}>{item.type}</Badge>
                    </div>
                    <p className="text-sm text-slate-600">{item.message}</p>
                    <p className="mt-2 text-xs text-slate-400">
                      {formatDateTime(item.createdAt)}
                    </p>
                  </div>
                </div>
                {!item.read && (
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => markNotificationRead(item.id)}
                  >
                    Mark read
                  </Button>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
