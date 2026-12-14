import { Link } from 'react-router-dom'
import {
  Users,
  GraduationCap,
  BookOpen,
  Activity,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  LineChart,
  Line,
} from 'recharts'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import ChartCard from '../../components/charts/ChartCard'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import { useAppData } from '../../context/AppDataContext'
import { adminMonthlyRegistrations, adminEnrollmentTrends } from '../../data/analytics'
import { ROUTES } from '../../constants'
import { formatDate } from '../../utils/format'

export default function Dashboard() {
  const { data } = useAppData()
  const pendingTeachers = data.teachers.filter((teacher) => teacher.approvalStatus === 'pending')
  const recentStudents = [...data.students]
    .sort((a, b) => b.registeredAt.localeCompare(a.registeredAt))
    .slice(0, 5)
  const recentCourses = data.courses
    .filter((course) => course.status === 'published')
    .slice(0, 5)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Welcome, Super Admin"
        subtitle="Monitor platform users, courses and analytics."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Students" value={data.students.length} icon={GraduationCap} />
        <StatCard title="Total Teachers" value={data.teachers.length} icon={Users} tone="info" />
        <StatCard
          title="Total Courses"
          value={data.courses.filter((course) => course.status === 'published').length}
          icon={BookOpen}
          tone="success"
        />
        <StatCard
          title="Active Enrollments"
          value={data.enrollments.length}
          icon={Activity}
          tone="warning"
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <ChartCard title="Monthly user registration" subtitle="Platform registrations">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={adminMonthlyRegistrations}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="students" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              <Bar dataKey="teachers" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Course enrollment trend">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={adminEnrollmentTrends}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="enrollments" stroke="#4f46e5" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 card-shadow">
          <h3 className="font-semibold text-slate-900">Recent registrations</h3>
          <div className="mt-4 space-y-3">
            {recentStudents.map((student) => (
              <div key={student.id} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-slate-800">{student.displayName}</p>
                  <p className="text-xs text-slate-500">{student.email}</p>
                </div>
                <span className="text-xs text-slate-400">{formatDate(student.registeredAt)}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-5 card-shadow">
          <h3 className="font-semibold text-slate-900">Pending teacher approvals</h3>
          <div className="mt-4 space-y-3">
            {pendingTeachers.map((teacher) => (
              <div key={teacher.id} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-slate-800">{teacher.displayName}</p>
                  <p className="text-xs text-slate-500">{teacher.specialization}</p>
                </div>
                <Badge tone="warning">Pending</Badge>
              </div>
            ))}
            {!pendingTeachers.length && (
              <p className="text-sm text-slate-500">No pending approvals.</p>
            )}
          </div>
          <Link to={ROUTES.ADMIN.TEACHERS} className="mt-4 inline-block">
            <Button size="sm" variant="soft">
              Manage teachers
            </Button>
          </Link>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-5 card-shadow">
          <h3 className="font-semibold text-slate-900">Recently published courses</h3>
          <div className="mt-4 space-y-3">
            {recentCourses.map((course) => (
              <div key={course.id} className="text-sm">
                <p className="font-medium text-slate-800">{course.title}</p>
                <p className="text-xs text-slate-500">
                  {course.teacherName} · {course.enrollments} enrollments
                </p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to={ROUTES.ADMIN.STUDENTS}>
              <Button size="sm">Students</Button>
            </Link>
            <Link to={ROUTES.ADMIN.COURSES}>
              <Button size="sm" variant="secondary">
                Courses
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
