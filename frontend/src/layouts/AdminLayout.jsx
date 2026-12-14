import {
  LayoutDashboard,
  GraduationCap,
  Users,
  BookOpen,
  Tags,
  ChartColumn,
  Settings,
} from 'lucide-react'
import { Outlet } from 'react-router-dom'
import DashboardShell from '../components/common/DashboardShell'
import { ROUTES } from '../constants'

const navItems = [
  { to: ROUTES.ADMIN.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
  { to: ROUTES.ADMIN.STUDENTS, label: 'Manage Students', icon: GraduationCap },
  { to: ROUTES.ADMIN.TEACHERS, label: 'Manage Teachers', icon: Users },
  { to: ROUTES.ADMIN.COURSES, label: 'Manage Courses', icon: BookOpen },
  { to: ROUTES.ADMIN.CATEGORIES, label: 'Course Categories', icon: Tags },
  { to: ROUTES.ADMIN.REPORTS, label: 'Reports and Analytics', icon: ChartColumn },
  { to: ROUTES.ADMIN.SETTINGS, label: 'Settings', icon: Settings },
]

export default function AdminLayout() {
  return (
    <DashboardShell
      title="Admin Portal"
      navItems={navItems}
      notificationsLink={ROUTES.ADMIN.DASHBOARD}
      profileTo={ROUTES.ADMIN.SETTINGS}
      settingsTo={ROUTES.ADMIN.SETTINGS}
    >
      <Outlet />
    </DashboardShell>
  )
}
