import {
  LayoutDashboard,
  Compass,
  BookOpen,
  ClipboardList,
  ChartColumn,
  Award,
  MessagesSquare,
  Bell,
  Bot,
  Sparkles,
  User,
  Settings,
} from 'lucide-react'
import { Outlet } from 'react-router-dom'
import DashboardShell from '../components/common/DashboardShell'
import { ROUTES } from '../constants'

const navItems = [
  { to: ROUTES.STUDENT.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
  { to: ROUTES.STUDENT.COURSES, label: 'Explore Courses', icon: Compass },
  { to: ROUTES.STUDENT.MY_LEARNING, label: 'My Learning', icon: BookOpen },
  { to: ROUTES.STUDENT.QUIZZES, label: 'Quizzes', icon: ClipboardList },
  { to: ROUTES.STUDENT.PROGRESS, label: 'Learning Progress', icon: ChartColumn },
  { to: ROUTES.STUDENT.CERTIFICATES, label: 'Certificates', icon: Award },
  { to: ROUTES.STUDENT.DISCUSSIONS, label: 'Discussions', icon: MessagesSquare },
  { to: ROUTES.STUDENT.NOTIFICATIONS, label: 'Notifications', icon: Bell },
  { label: 'Smart Features', divider: true },
  { to: ROUTES.STUDENT.SMART_TUTOR, label: 'Smart Tutor', icon: Bot, badge: 'Soon' },
  {
    to: ROUTES.STUDENT.RECOMMENDATIONS,
    label: 'Recommendations',
    icon: Sparkles,
    badge: 'Soon',
  },
  { label: 'Account', divider: true },
  { to: ROUTES.STUDENT.PROFILE, label: 'My Profile', icon: User },
  { to: ROUTES.STUDENT.SETTINGS, label: 'Settings', icon: Settings },
]

export default function StudentLayout() {
  return (
    <DashboardShell
      title="Student Portal"
      navItems={navItems}
      notificationsLink={ROUTES.STUDENT.NOTIFICATIONS}
      profileTo={ROUTES.STUDENT.PROFILE}
      settingsTo={ROUTES.STUDENT.SETTINGS}
    >
      <Outlet />
    </DashboardShell>
  )
}
