import {
  LayoutDashboard,
  BookOpen,
  PlusCircle,
  ListVideo,
  ClipboardList,
  Users,
  ChartColumn,
  MessagesSquare,
  Megaphone,
  Sparkles,
  User,
  Settings,
} from 'lucide-react'
import { Outlet } from 'react-router-dom'
import DashboardShell from '../components/common/DashboardShell'
import { ROUTES } from '../constants'

const navItems = [
  { to: ROUTES.TEACHER.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
  { to: ROUTES.TEACHER.COURSES, label: 'My Courses', icon: BookOpen },
  { to: ROUTES.TEACHER.CREATE_COURSE, label: 'Create Course', icon: PlusCircle },
  { to: ROUTES.TEACHER.LESSONS, label: 'Manage Lessons', icon: ListVideo },
  { to: ROUTES.TEACHER.QUIZZES, label: 'Manage Quizzes', icon: ClipboardList },
  { to: ROUTES.TEACHER.STUDENTS, label: 'Enrolled Students', icon: Users },
  { to: ROUTES.TEACHER.ANALYTICS, label: 'Student Performance', icon: ChartColumn },
  { to: ROUTES.TEACHER.DISCUSSIONS, label: 'Discussions', icon: MessagesSquare },
  { to: ROUTES.TEACHER.ANNOUNCEMENTS, label: 'Announcements', icon: Megaphone },
  { label: 'Smart Features', divider: true },
  { to: ROUTES.TEACHER.AI_QUIZ, label: 'AI Quiz Generator', icon: Sparkles, badge: 'Soon' },
  { label: 'Account', divider: true },
  { to: ROUTES.TEACHER.PROFILE, label: 'My Profile', icon: User },
  { to: ROUTES.TEACHER.SETTINGS, label: 'Settings', icon: Settings },
]

export default function TeacherLayout() {
  return (
    <DashboardShell
      title="Teacher Portal"
      navItems={navItems}
      notificationsLink={ROUTES.TEACHER.DASHBOARD}
      profileTo={ROUTES.TEACHER.PROFILE}
      settingsTo={ROUTES.TEACHER.SETTINGS}
    >
      <Outlet />
    </DashboardShell>
  )
}
