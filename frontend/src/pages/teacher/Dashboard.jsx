import { Link } from 'react-router-dom'
import {
  BookOpen,
  Users,
  Sparkles,
  Star,
  PlusCircle,
  ListVideo,
  ClipboardList,
  ArrowRight,
} from 'lucide-react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import Button from '../../components/common/Button'
import Badge from '../../components/common/Badge'
import ChartCard from '../../components/charts/ChartCard'
import CourseThumbnail from '../../components/courses/CourseThumbnail'
import EmptyState from '../../components/common/EmptyState'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { ROUTES, COURSE_STATUS } from '../../constants'
import {
  teacherMonthlyEnrollments,
  teacherCoursePerformance,
  teacherRecentStudents,
} from '../../data/analytics'
import { formatDate } from '../../utils/format'

export default function Dashboard() {
  const { user } = useAuth()
  const { data } = useAppData()
  const teacherId = user?.userId

  const teacherCourses = (data.courses || []).filter((course) => course.teacherId === teacherId)
  const published = teacherCourses.filter((course) => course.status === COURSE_STATUS.PUBLISHED)
  const drafts = teacherCourses.filter((course) => course.status === COURSE_STATUS.DRAFT)
  const courseIds = new Set(teacherCourses.map((course) => course.id))

  const enrolledStudentIds = new Set(
    (data.enrollments || [])
      .filter((enrollment) => courseIds.has(enrollment.courseId))
      .map((enrollment) => enrollment.studentId)
  )

  const studentCount = enrolledStudentIds.size

  const rated = published.filter((course) => course.rating > 0)
  const avgRating =
    rated.length > 0
      ? (rated.reduce((sum, course) => sum + course.rating, 0) / rated.length).toFixed(1)
      : '—'

  const upcomingQuizzes = (data.quizzes || [])
    .filter((quiz) => quiz.teacherId === teacherId)
    .sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate)))
    .slice(0, 4)

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome back, ${user?.displayName || 'Teacher'}`}
        subtitle="Here is an overview of your courses, students, and upcoming work."
        actions={
          <Link to={ROUTES.TEACHER.CREATE_COURSE}>
            <Button>
              <PlusCircle className="h-4 w-4" />
              Create Course
            </Button>
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Courses" value={teacherCourses.length} icon={BookOpen} hint="All your courses" />
        <StatCard
          title="Students"
          value={studentCount}
          icon={Users}
          tone="info"
          hint="Across your courses"
        />
        <StatCard
          title="Active"
          value={published.length}
          icon={Sparkles}
          tone="success"
          hint="Published courses"
        />
        <StatCard title="Rating" value={avgRating || '4.8'} icon={Star} tone="warning" hint="Average course rating" />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <ChartCard title="Monthly Enrollments" subtitle="New students joining your courses">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={teacherMonthlyEnrollments}>
              <defs>
                <linearGradient id="enrollFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#4F46E5" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} />
              <YAxis tick={{ fill: '#64748B', fontSize: 12 }} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="students"
                stroke="#4F46E5"
                fill="url(#enrollFill)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Course Performance" subtitle="Completion rates by course">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={teacherCoursePerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 11 }} />
              <YAxis tick={{ fill: '#64748B', fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="completion" fill="#312E81" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="card-shadow rounded-2xl border border-slate-100 bg-white p-5 xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">Recent Students</h3>
            <Link to={ROUTES.TEACHER.STUDENTS} className="text-sm font-medium text-brand-700 hover:underline">
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-slate-500">
                <tr>
                  <th className="pb-3 font-medium">Student</th>
                  <th className="pb-3 font-medium">Course</th>
                  <th className="pb-3 font-medium">Enrolled</th>
                </tr>
              </thead>
              <tbody>
                {teacherRecentStudents.map((student) => (
                  <tr key={`${student.id}-${student.course}`} className="border-t border-slate-100">
                    <td className="py-3 font-medium text-slate-800">{student.name}</td>
                    <td className="py-3 text-slate-600">{student.course}</td>
                    <td className="py-3 text-slate-500">{formatDate(student.enrolledAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card-shadow rounded-2xl border border-slate-100 bg-white p-5">
          <h3 className="mb-4 font-semibold text-slate-900">Quick Actions</h3>
          <div className="space-y-2">
            <Link to={ROUTES.TEACHER.CREATE_COURSE} className="block">
              <Button variant="soft" className="w-full justify-start">
                <PlusCircle className="h-4 w-4" />
                Create Course
              </Button>
            </Link>
            <Link to={ROUTES.TEACHER.LESSONS} className="block">
              <Button variant="secondary" className="w-full justify-start">
                <ListVideo className="h-4 w-4" />
                Manage Lessons
              </Button>
            </Link>
            <Link to={ROUTES.TEACHER.CREATE_QUIZ} className="block">
              <Button variant="secondary" className="w-full justify-start">
                <ClipboardList className="h-4 w-4" />
                Create Quiz
              </Button>
            </Link>
            <Link to={ROUTES.TEACHER.STUDENTS} className="block">
              <Button variant="secondary" className="w-full justify-start">
                <Users className="h-4 w-4" />
                View Students
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <div className="card-shadow rounded-2xl border border-slate-100 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">Published Courses</h3>
            <Badge tone="success">{published.length}</Badge>
          </div>
          {published.length === 0 ? (
            <EmptyState title="No published courses" description="Publish a draft to make it visible to students." />
          ) : (
            <ul className="space-y-3">
              {published.slice(0, 5).map((course) => (
                <li key={course.id} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
                  <CourseThumbnail course={course} className="h-12 w-12 shrink-0 text-xs" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-slate-900">{course.title}</p>
                    <p className="text-xs text-slate-500">
                      {course.enrollments || 0} students · ★ {course.rating || '—'}
                    </p>
                  </div>
                  <Link to={`/teacher/courses/${course.id}/edit`} className="text-brand-700">
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card-shadow rounded-2xl border border-slate-100 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">Draft Courses</h3>
            <Badge tone="warning">{drafts.length}</Badge>
          </div>
          {drafts.length === 0 ? (
            <EmptyState title="No drafts" description="All your courses are published." />
          ) : (
            <ul className="space-y-3">
              {drafts.slice(0, 5).map((course) => (
                <li key={course.id} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
                  <CourseThumbnail course={course} className="h-12 w-12 shrink-0 text-xs" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-slate-900">{course.title}</p>
                    <p className="text-xs text-slate-500">{course.category}</p>
                  </div>
                  <Link to={`/teacher/courses/${course.id}/edit`}>
                    <Button size="sm" variant="soft">
                      Edit
                    </Button>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="card-shadow rounded-2xl border border-slate-100 bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold text-slate-900">Upcoming Quizzes</h3>
          <Link to={ROUTES.TEACHER.QUIZZES} className="text-sm font-medium text-brand-700 hover:underline">
            Manage quizzes
          </Link>
        </div>
        {upcomingQuizzes.length === 0 ? (
          <EmptyState title="No quizzes yet" description="Create a quiz for one of your courses." />
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {upcomingQuizzes.map((quiz) => (
              <div key={quiz.id} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-slate-900">{quiz.title}</p>
                    <p className="mt-1 text-sm text-slate-500">{quiz.courseTitle}</p>
                  </div>
                  <Badge tone="brand">{quiz.questionCount} Qs</Badge>
                </div>
                <p className="mt-3 text-xs text-slate-500">Due {formatDate(quiz.dueDate)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
