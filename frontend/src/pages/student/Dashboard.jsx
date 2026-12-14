import { Link } from 'react-router-dom'
import {
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Bot,
  Sparkles,
  ArrowRight,
  PlayCircle,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import CourseCard from '../../components/courses/CourseCard'
import ChartCard from '../../components/charts/ChartCard'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import { ROUTES } from '../../constants'
import { studentWeeklyActivity, recentActivity } from '../../data/analytics'
import { formatDate } from '../../utils/format'

export default function Dashboard() {
  const { user } = useAuth()
  const { data } = useAppData()
  const studentId = user?.userId

  const myEnrollments = data.enrollments.filter((e) => e.studentId === studentId)
  const enrolledCount = myEnrollments.length
  const completedCount = myEnrollments.filter((e) => e.status === 'completed').length

  const myAttempts = data.quizAttempts.filter((a) => a.studentId === studentId)
  const avgQuiz = myAttempts.length
    ? Math.round(myAttempts.reduce((sum, a) => sum + a.score, 0) / myAttempts.length)
    : 0

  const learningHours = Math.round(
    studentWeeklyActivity.reduce((sum, d) => sum + d.hours, 0)
  )

  const inProgress = myEnrollments
    .filter((e) => e.status === 'in_progress')
    .map((enrollment) => ({
      enrollment,
      course: data.courses.find((c) => c.id === enrollment.courseId),
    }))
    .filter((item) => item.course)
    .slice(0, 4)

  const upcomingQuizzes = data.quizzes
    .filter((quiz) => {
      const enrolled = myEnrollments.some((e) => e.courseId === quiz.courseId)
      const attempted = myAttempts.some((a) => a.quizId === quiz.id)
      return enrolled && !attempted
    })
    .slice(0, 4)

  const comingSoonCourses = data.courses
    .filter((c) => c.comingSoon || c.status === 'draft')
    .slice(0, 3)

  const activityIcon = {
    lesson: BookOpen,
    quiz: ClipboardList,
    enrollment: PlayCircle,
    certificate: CheckCircle2,
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Welcome back, ${user?.displayName || 'Student'}!`}
        subtitle="Pick up where you left off and keep building momentum this week."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Enrolled" value={enrolledCount} icon={BookOpen} tone="brand" />
        <StatCard title="Completed" value={completedCount} icon={CheckCircle2} tone="success" />
        <StatCard title="Avg Quiz" value={`${avgQuiz}%`} icon={ClipboardList} tone="info" />
        <StatCard
          title="Learning Hours"
          value={learningHours}
          icon={Clock3}
          tone="warning"
          hint="This week"
        />
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Continue Learning</h2>
          <Link
            to={ROUTES.STUDENT.MY_LEARNING}
            className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 hover:text-brand-800"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {inProgress.map(({ course, enrollment }) => (
            <CourseCard
              key={enrollment.id}
              course={course}
              showProgress
              progress={enrollment.progress}
              primaryAction={
                <Link to={`/student/learn/${course.id}`}>
                  <Button>
                    <PlayCircle className="h-4 w-4" /> Continue
                  </Button>
                </Link>
              }
            />
          ))}
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ChartCard title="Weekly Activity" subtitle="Hours spent learning this week">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={studentWeeklyActivity}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: '#EEF2FF' }}
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #E2E8F0',
                  }}
                />
                <Bar dataKey="hours" fill="#4F46E5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <div className="card-shadow rounded-2xl border border-slate-100 bg-white p-5">
          <h3 className="font-semibold text-slate-900">Recent Activity</h3>
          <ul className="mt-4 space-y-3">
            {recentActivity.map((item) => {
              const Icon = activityIcon[item.type] || BookOpen
              return (
                <li
                  key={item.id}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3"
                >
                  <div className="rounded-lg bg-brand-50 p-2 text-brand-700">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">{item.text}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{item.time}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-shadow rounded-2xl border border-slate-100 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">Upcoming Quizzes</h3>
            <Link to={ROUTES.STUDENT.QUIZZES} className="text-sm font-medium text-brand-700">
              See all
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingQuizzes.length === 0 ? (
              <p className="text-sm text-slate-500">No upcoming quizzes right now.</p>
            ) : (
              upcomingQuizzes.map((quiz) => (
                <div
                  key={quiz.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 px-4 py-3"
                >
                  <div>
                    <p className="font-medium text-slate-900">{quiz.title}</p>
                    <p className="text-xs text-slate-500">
                      {quiz.courseTitle} · Due {formatDate(quiz.dueDate)}
                    </p>
                  </div>
                  <Link to={`/student/quizzes/${quiz.id}`}>
                    <Button size="sm">Start</Button>
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="card-shadow rounded-2xl border border-slate-100 bg-white p-5">
          <h3 className="mb-4 font-semibold text-slate-900">Coming Soon</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {comingSoonCourses.map((course) => (
              <div
                key={course.id}
                className="rounded-xl border border-slate-100 bg-slate-50/80 p-3"
              >
                <Badge tone="warning" className="mb-2">
                  Coming Soon
                </Badge>
                <p className="text-sm font-semibold text-slate-900">{course.title}</p>
                <p className="mt-1 line-clamp-2 text-xs text-slate-500">{course.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Future Smart Features</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link
            to={ROUTES.STUDENT.SMART_TUTOR}
            className="card-shadow group rounded-2xl border border-slate-100 bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white transition hover:shadow-lg"
          >
            <div className="mb-3 inline-flex rounded-xl bg-white/15 p-2.5">
              <Bot className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold">Smart Tutor</h3>
            <p className="mt-1 text-sm text-brand-100">
              Get personalized explanations and practice help when you get stuck.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-white/90 group-hover:gap-2">
              Preview <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
          <Link
            to={ROUTES.STUDENT.RECOMMENDATIONS}
            className="card-shadow group rounded-2xl border border-slate-100 bg-white p-6 transition hover:border-brand-200 hover:shadow-lg"
          >
            <div className="mb-3 inline-flex rounded-xl bg-brand-50 p-2.5 text-brand-700">
              <Sparkles className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">Recommendations</h3>
            <p className="mt-1 text-sm text-slate-500">
              Discover courses and topics matched to your learning patterns.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700 group-hover:gap-2">
              Preview <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  )
}
