import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, PlayCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import EmptyState from '../../components/common/EmptyState'
import CourseCard from '../../components/courses/CourseCard'
import { classNames } from '../../utils/format'
import { ROUTES } from '../../constants'

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'completed', label: 'Completed' },
]

export default function MyLearning() {
  const { user } = useAuth()
  const { data } = useAppData()
  const [tab, setTab] = useState('all')

  const items = useMemo(() => {
    const enrollments = data.enrollments.filter((e) => e.studentId === user?.userId)
    return enrollments
      .map((enrollment) => ({
        enrollment,
        course: data.courses.find((c) => c.id === enrollment.courseId),
      }))
      .filter((item) => item.course)
      .filter((item) => {
        if (tab === 'all') return true
        return item.enrollment.status === tab
      })
      .sort((a, b) =>
        String(b.enrollment.lastAccessedAt || '').localeCompare(
          String(a.enrollment.lastAccessedAt || '')
        )
      )
  }, [data.enrollments, data.courses, user?.userId, tab])

  return (
    <div>
      <PageHeader
        title="My Learning"
        subtitle="Track progress across all of your enrolled courses."
      />

      <div className="mb-6 inline-flex rounded-2xl border border-slate-200 bg-white p-1">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={classNames(
              'rounded-xl px-4 py-2 text-sm font-medium transition',
              tab === item.id
                ? 'bg-brand-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-50'
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title={tab === 'completed' ? 'No completed courses yet' : 'No courses in this view'}
          description="Explore the catalog and enroll to start building your learning path."
          action={
            <Link to={ROUTES.STUDENT.COURSES}>
              <Button>Explore Courses</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map(({ course, enrollment }) => (
            <CourseCard
              key={enrollment.id}
              course={course}
              showProgress
              progress={enrollment.progress}
              to={`/student/courses/${course.id}`}
              primaryAction={
                <Link to={`/student/learn/${course.id}`}>
                  <Button>
                    <PlayCircle className="h-4 w-4" />
                    {enrollment.status === 'completed' ? 'Review' : 'Continue'}
                  </Button>
                </Link>
              }
              secondaryAction={
                <Link to={`/student/courses/${course.id}`}>
                  <Button variant="secondary">Details</Button>
                </Link>
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}
