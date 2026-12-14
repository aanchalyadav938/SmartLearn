import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Line,
  LineChart,
} from 'recharts'
import PageHeader from '../../components/common/PageHeader'
import ChartCard from '../../components/charts/ChartCard'
import {
  adminEnrollmentTrends,
  adminMonthlyRegistrations,
  popularCourses,
  teacherCoursePerformance,
} from '../../data/analytics'

export default function Reports() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports and Analytics"
        subtitle="Platform analytics and engagement overview."
      />
      <div className="grid gap-5 xl:grid-cols-2">
        <ChartCard title="User growth">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={adminMonthlyRegistrations}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="students" fill="#4f46e5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Course enrollments">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={adminEnrollmentTrends}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="enrollments" stroke="#0ea5e9" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Popular courses">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={popularCourses} layout="vertical" margin={{ left: 24 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" />
              <YAxis type="category" dataKey="name" width={120} />
              <Tooltip />
              <Bar dataKey="enrollments" fill="#6366f1" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Course completion rates">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={teacherCoursePerformance}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" hide />
              <YAxis />
              <Tooltip />
              <Bar dataKey="completion" fill="#16a34a" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  )
}
