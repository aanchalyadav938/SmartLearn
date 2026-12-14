import { useMemo } from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import PageHeader from '../../components/common/PageHeader'
import ChartCard from '../../components/charts/ChartCard'
import DataTable from '../../components/tables/DataTable'
import ProgressBar from '../../components/common/ProgressBar'
import Badge from '../../components/common/Badge'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { teacherCoursePerformance, quizScoreDistribution } from '../../data/analytics'

const PIE_COLORS = ['#EF4444', '#F59E0B', '#4F46E5', '#059669']

export default function Analytics() {
  const { user } = useAuth()
  const { data } = useAppData()

  const { topPerformers, needingImprovement, completionData } = useMemo(() => {
    const courseMap = Object.fromEntries(
      (data.courses || [])
        .filter((course) => course.teacherId === user?.userId)
        .map((course) => [course.id, course])
    )
    const studentMap = Object.fromEntries((data.students || []).map((student) => [student.id, student]))

    const enrollmentRows = (data.enrollments || [])
      .filter((enrollment) => courseMap[enrollment.courseId])
      .map((enrollment) => ({
        id: enrollment.id,
        studentName: studentMap[enrollment.studentId]?.displayName || enrollment.studentId,
        courseTitle: courseMap[enrollment.courseId]?.title || enrollment.courseId,
        progress: enrollment.progress || 0,
        status: enrollment.status,
      }))

    const sorted = [...enrollmentRows].sort((a, b) => b.progress - a.progress)
    return {
      topPerformers: sorted.filter((row) => row.progress >= 70).slice(0, 5),
      needingImprovement: sorted.filter((row) => row.progress < 50).slice(0, 5),
      completionData: teacherCoursePerformance,
    }
  }, [data.courses, data.enrollments, data.students, user?.userId])

  const performerColumns = [
    { key: 'studentName', header: 'Student' },
    { key: 'courseTitle', header: 'Course' },
    {
      key: 'progress',
      header: 'Progress',
      render: (row) => (
        <div className="min-w-[120px]">
          <ProgressBar value={row.progress} />
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <Badge tone={row.status === 'completed' ? 'success' : 'brand'}>
          {row.status === 'completed' ? 'Completed' : 'Active'}
        </Badge>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Student Performance"
        subtitle="Completion trends, quiz distribution, and learner insights."
      />

      <div className="grid gap-4 xl:grid-cols-2">
        <ChartCard title="Course Completion" subtitle="Average completion by course">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={completionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 11 }} />
              <YAxis tick={{ fill: '#64748B', fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="completion" fill="#4F46E5" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Quiz Score Distribution" subtitle="How students score on your quizzes">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={quizScoreDistribution}
                dataKey="count"
                nameKey="range"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label={({ range, count }) => `${range}: ${count}`}
              >
                {quizScoreDistribution.map((entry, index) => (
                  <Cell key={entry.range} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <div className="card-shadow overflow-hidden rounded-2xl border border-slate-100 bg-white p-5">
          <h3 className="mb-4 font-semibold text-slate-900">Top Performers</h3>
          <DataTable
            columns={performerColumns}
            rows={topPerformers}
            emptyMessage="No high-progress enrollments yet."
          />
        </div>
        <div className="card-shadow overflow-hidden rounded-2xl border border-slate-100 bg-white p-5">
          <h3 className="mb-4 font-semibold text-slate-900">Needing Improvement</h3>
          <DataTable
            columns={performerColumns}
            rows={needingImprovement}
            emptyMessage="No at-risk students right now."
          />
        </div>
      </div>
    </div>
  )
}
