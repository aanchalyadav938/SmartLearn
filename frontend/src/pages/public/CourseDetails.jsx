import { Link, useParams } from 'react-router-dom'
import { Clock3, BookOpen, Star } from 'lucide-react'
import Breadcrumb from '../../components/common/Breadcrumb'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import CourseThumbnail from '../../components/courses/CourseThumbnail'
import { useAppData } from '../../context/AppDataContext'
import { ROUTES } from '../../constants'

export default function CourseDetails() {
  const { courseId } = useParams()
  const { data } = useAppData()
  const course = data.courses.find((item) => item.id === courseId)
  const lessons = data.lessons
    .filter((lesson) => lesson.courseId === courseId)
    .sort((a, b) => a.order - b.order)
  const reviews = data.reviews.filter((review) => review.courseId === courseId)

  if (!course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Course not found</h1>
        <Link to={ROUTES.COURSES} className="mt-4 inline-block text-brand-700">
          Back to courses
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Breadcrumb
        items={[
          { label: 'Home', to: ROUTES.HOME },
          { label: 'Courses', to: ROUTES.COURSES },
          { label: course.title },
        ]}
      />
      <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
        <div>
          <div className="flex flex-wrap gap-2">
            <Badge tone="brand">{course.category}</Badge>
            <Badge>{course.difficulty}</Badge>
          </div>
          <h1 className="mt-4 text-3xl font-bold text-slate-900">{course.title}</h1>
          <p className="mt-3 text-slate-600">{course.description}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1">
              <BookOpen className="h-4 w-4" /> {course.lessonCount} lessons
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock3 className="h-4 w-4" /> {course.durationHours} hours
            </span>
            <span className="inline-flex items-center gap-1">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {course.rating} (
              {course.reviewCount} reviews)
            </span>
          </div>
          <div className="mt-8 rounded-2xl border border-slate-100 bg-white p-5 card-shadow">
            <h2 className="font-semibold text-slate-900">Learning objectives</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
              {course.objectives?.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="mt-5 rounded-2xl border border-slate-100 bg-white p-5 card-shadow">
            <h2 className="font-semibold text-slate-900">Curriculum</h2>
            <div className="mt-3 space-y-2">
              {lessons.map((lesson) => (
                <div key={lesson.id} className="rounded-xl bg-slate-50 px-4 py-3 text-sm">
                  <p className="font-medium text-slate-800">
                    {lesson.order}. {lesson.title}
                  </p>
                  <p className="text-slate-500">{lesson.description}</p>
                </div>
              ))}
              {!lessons.length && <p className="text-sm text-slate-500">Curriculum coming soon.</p>}
            </div>
          </div>
          <div className="mt-5 rounded-2xl border border-slate-100 bg-white p-5 card-shadow">
            <h2 className="font-semibold text-slate-900">Reviews</h2>
            <div className="mt-3 space-y-3">
              {reviews.map((review) => (
                <div key={review.id} className="rounded-xl border border-slate-100 px-4 py-3">
                  <p className="text-sm font-medium text-slate-900">
                    {review.studentName} · {review.rating}/5
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{review.comment}</p>
                </div>
              ))}
              {!reviews.length && <p className="text-sm text-slate-500">No reviews yet.</p>}
            </div>
          </div>
        </div>
        <aside className="space-y-4">
          <CourseThumbnail course={course} className="h-48 w-full" />
          <div className="rounded-2xl border border-slate-100 bg-white p-5 card-shadow">
            <p className="text-sm text-slate-500">Instructor</p>
            <p className="mt-1 font-semibold text-slate-900">{course.teacherName}</p>
            <p className="mt-4 text-sm text-slate-500">Prerequisites</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
              {course.prerequisites?.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link to={ROUTES.LOGIN} className="mt-5 block">
              <Button className="w-full">Login to Enroll</Button>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
