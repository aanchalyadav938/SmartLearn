import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts'
import { ChartColumn } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import PageHeader from '../../components/common/PageHeader'
import ChartCard from '../../components/charts/ChartCard'
import ProgressBar from '../../components/common/ProgressBar'
import Button from '../../components/common/Button'
import EmptyState from '../../components/common/EmptyState'
import { studentWeeklyActivity, studentQuizPerformance } from '../../data/analytics'
import { ROUTES } from '../../constants'

export default function Progress() {
  const { user } = useAuth()
  const { data } = useAppData()

  const courseProgress = useMemo(() => {
    return data.enrollments
      .filter((e) => e.studentId === user?.userId)
      .map((enrollment) => {
        const course = data.courses.find((c) => c.id === enrollment.courseId)
        return course
          ? {
              id: enrollment.id,
              courseId: course.id,
              title: course.title,
              progress: enrollment.progress,
              status: enrollment.status,
            }
          : null
      })
      .filter(Boolean)
  }, [data.enrollments, data.courses, user?.userId])

  const quizChartData = useMemo(() => {
    const attempts = data.quizAttempts.filter((a) => a.studentId === user?.userId)
    if (!attempts.length) return studentQuizPerformance

    return data.quizzes.map((quiz) => {
      const attempt = attempts.find((a) => a.quizId === quiz.id)
      return {
        name: quiz.title.replace(' Assessment', '').replace(' Quiz', ''),
        score: attempt?.score ?? 0,
      }
    })
  }, [data.quizAttempts, data.quizzes, user?.userId])

  return (
    <div className="space-y-8">
      <PageHeader
        title="Learning Progress"
        subtitle="Monitor weekly activity, quiz scores, and course completion."
      />

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Weekly Activity" subtitle="Hours spent learning">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={studentWeeklyActivity}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="day" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0' }}
              />
              <Bar dataKey="hours" fill="#4F46E5" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Quiz Performance" subtitle="Latest scores by assessment">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={quizChartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 100]} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0' }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#6366F1"
                strokeWidth={3}
                dot={{ r: 5, fill: '#4F46E5' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <section className="card-shadow rounded-2xl border border-slate-100 bg-white p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-slate-900">Course Progress</h2>
          <Link to={ROUTES.STUDENT.MY_LEARNING} className="text-sm font-medium text-brand-700">
            Open My Learning
          </Link>
        </div>

        {courseProgress.length === 0 ? (
          <EmptyState
            icon={ChartColumn}
            title="No progress data yet"
            description="Enroll in a course to start tracking completion."
            action={
              <Link to={ROUTES.STUDENT.COURSES}>
                <Button>Explore Courses</Button>
              </Link>
            }
          />
        ) : (
          <div className="space-y-4">
            {courseProgress.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <Link
                    to={`/student/learn/${item.courseId}`}
                    className="font-medium text-slate-900 hover:text-brand-700"
                  >
                    {item.title}
                  </Link>
                  <span className="text-xs capitalize text-slate-500">
                    {item.status.replace('_', ' ')}
                  </span>
                </div>
                <ProgressBar value={item.progress} />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
