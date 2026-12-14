import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  BookOpen,
  Clock3,
  Star,
  CheckCircle2,
  PlayCircle,
  User,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { enrollInCourse } from '../../services/studentService'
import PageHeader from '../../components/common/PageHeader'
import Breadcrumb from '../../components/common/Breadcrumb'
import Button from '../../components/common/Button'
import Badge from '../../components/common/Badge'
import CourseThumbnail from '../../components/courses/CourseThumbnail'
import EmptyState from '../../components/common/EmptyState'
import { ROUTES } from '../../constants'
import { formatDate } from '../../utils/format'

export default function CourseDetails() {
  const { courseId } = useParams()
  const { user } = useAuth()
  const { data, setData, pushToast } = useAppData()
  const [enrolling, setEnrolling] = useState(false)

  const course = data.courses.find((c) => c.id === courseId)
  const lessons = useMemo(
    () =>
      data.lessons
        .filter((lesson) => lesson.courseId === courseId)
        .sort((a, b) => a.order - b.order),
    [data.lessons, courseId]
  )
  const reviews = data.reviews.filter((review) => review.courseId === courseId)
  const enrollment = data.enrollments.find(
    (e) => e.studentId === user?.userId && e.courseId === courseId
  )
  const isEnrolled = Boolean(enrollment)

  async function handleEnroll() {
    if (!user?.userId || !course) return
    setEnrolling(true)
    try {
      const next = await enrollInCourse(data, {
        studentId: user.userId,
        courseId: course.id,
      })
      setData(next)
      pushToast('Enrollment confirmed', 'success')
    } catch {
      pushToast('Unable to enroll right now', 'error')
    } finally {
      setEnrolling(false)
    }
  }

  if (!course) {
    return (
      <EmptyState
        icon={BookOpen}
        title="Course not found"
        description="This course may have been removed or is unavailable."
        action={
          <Link to={ROUTES.STUDENT.COURSES}>
            <Button>Back to Explore</Button>
          </Link>
        }
      />
    )
  }

  return (
    <div>
      <Breadcrumb
        items={[
          { label: 'Explore', to: ROUTES.STUDENT.COURSES },
          { label: course.title },
        ]}
      />
      <PageHeader
        title={course.title}
        subtitle={course.description}
        actions={
          isEnrolled ? (
            <Link to={`/student/learn/${course.id}`}>
              <Button>
                <PlayCircle className="h-4 w-4" /> Continue Learning
              </Button>
            </Link>
          ) : (
            <Button loading={enrolling} onClick={handleEnroll}>
              Enroll Now
            </Button>
          )
        }
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <div className="card-shadow overflow-hidden rounded-2xl border border-slate-100 bg-white">
            <CourseThumbnail course={course} className="h-56 w-full rounded-none" />
            <div className="space-y-4 p-6">
              <div className="flex flex-wrap gap-2">
                <Badge tone="brand">{course.category}</Badge>
                <Badge>{course.difficulty}</Badge>
                {course.comingSoon && <Badge tone="warning">Coming Soon</Badge>}
                {isEnrolled && <Badge tone="success">Enrolled</Badge>}
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4" /> {course.lessonCount} lessons
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="h-4 w-4" /> {course.durationHours} hours
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {course.rating || 'New'} ({course.reviewCount} reviews)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-4 w-4" /> {course.teacherName}
                </span>
              </div>
            </div>
          </div>

          <section className="card-shadow rounded-2xl border border-slate-100 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">Learning Objectives</h2>
            <ul className="mt-4 space-y-2">
              {(course.objectives || []).map((objective) => (
                <li key={objective} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  {objective}
                </li>
              ))}
            </ul>
            {course.prerequisites?.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Prerequisites
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                  {course.prerequisites.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <section className="card-shadow rounded-2xl border border-slate-100 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">Curriculum</h2>
            <div className="mt-4 space-y-2">
              {lessons.length === 0 ? (
                <p className="text-sm text-slate-500">Curriculum will be published soon.</p>
              ) : (
                lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {lesson.order}. {lesson.title}
                      </p>
                      <p className="text-xs text-slate-500">{lesson.description}</p>
                    </div>
                    <span className="shrink-0 text-xs text-slate-500">
                      {lesson.durationMinutes} min
                    </span>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="card-shadow rounded-2xl border border-slate-100 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">Reviews</h2>
            <div className="mt-4 space-y-3">
              {reviews.length === 0 ? (
                <p className="text-sm text-slate-500">No reviews yet for this course.</p>
              ) : (
                reviews.map((review) => (
                  <div
                    key={review.id}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-slate-900">{review.studentName}</p>
                      <span className="inline-flex items-center gap-1 text-sm text-amber-600">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {review.rating}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-600">{review.comment}</p>
                    <p className="mt-2 text-xs text-slate-400">{formatDate(review.date)}</p>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="card-shadow sticky top-6 rounded-2xl border border-slate-100 bg-white p-5">
            <h3 className="font-semibold text-slate-900">Course Summary</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Instructor</dt>
                <dd className="font-medium text-slate-800">{course.teacherName}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Level</dt>
                <dd className="font-medium text-slate-800">{course.difficulty}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Duration</dt>
                <dd className="font-medium text-slate-800">{course.durationHours}h</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Enrollments</dt>
                <dd className="font-medium text-slate-800">{course.enrollments}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Updated</dt>
                <dd className="font-medium text-slate-800">{formatDate(course.updatedAt)}</dd>
              </div>
            </dl>
            <div className="mt-5">
              {isEnrolled ? (
                <Link to={`/student/learn/${course.id}`} className="block">
                  <Button className="w-full">
                    <PlayCircle className="h-4 w-4" /> Continue Learning
                  </Button>
                </Link>
              ) : (
                <Button className="w-full" loading={enrolling} onClick={handleEnroll}>
                  Enroll Now
                </Button>
              )}
            </div>
            {enrollment && (
              <p className="mt-3 text-center text-xs text-slate-500">
                Progress: {enrollment.progress}%
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}
