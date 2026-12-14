import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, ChevronLeft, ChevronRight, FileText, PlayCircle } from 'lucide-react'
import Breadcrumb from '../../components/common/Breadcrumb'
import Button from '../../components/common/Button'
import ProgressBar from '../../components/common/ProgressBar'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { markLessonComplete } from '../../services/studentService'
import { ROUTES } from '../../constants'
import { classNames } from '../../utils/format'

export default function LearnCourse() {
  const { courseId } = useParams()
  const { user } = useAuth()
  const { data, setData, pushToast } = useAppData()
  const course = data.courses.find((item) => item.id === courseId)
  const lessons = useMemo(
    () =>
      data.lessons
        .filter((lesson) => lesson.courseId === courseId)
        .sort((a, b) => a.order - b.order),
    [data.lessons, courseId]
  )
  const enrollment = data.enrollments.find(
    (item) => item.studentId === user?.userId && item.courseId === courseId
  )
  const [activeLessonId, setActiveLessonId] = useState(lessons[0]?.id)
  const activeLesson = lessons.find((lesson) => lesson.id === activeLessonId) || lessons[0]
  const activeIndex = lessons.findIndex((lesson) => lesson.id === activeLesson?.id)

  if (!course || !enrollment) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <h1 className="text-xl font-semibold">Course unavailable</h1>
        <p className="mt-2 text-sm text-slate-500">Enroll in this course to access the learning interface.</p>
        <Link to={ROUTES.STUDENT.COURSES} className="mt-4 inline-block text-brand-700">
          Explore courses
        </Link>
      </div>
    )
  }

  async function handleComplete() {
    if (!activeLesson || !user?.userId) return
    const next = await markLessonComplete(data, {
      studentId: user.userId,
      courseId,
      lessonId: activeLesson.id,
      totalLessons: lessons.length,
    })
    setData(next)
    pushToast('Lesson marked as complete', 'success')
  }

  return (
    <div>
      <Breadcrumb
        items={[
          { label: 'My Learning', to: ROUTES.STUDENT.MY_LEARNING },
          { label: course.title },
        ]}
      />
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-slate-900">{course.title}</h1>
        <div className="mt-3 max-w-md">
          <ProgressBar value={enrollment.progress} />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-2xl border border-slate-100 bg-white p-3 card-shadow">
          <p className="px-2 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Lessons
          </p>
          <div className="space-y-1">
            {lessons.map((lesson) => {
              const done = enrollment.completedLessonIds.includes(lesson.id)
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => setActiveLessonId(lesson.id)}
                  className={classNames(
                    'flex w-full items-start gap-2 rounded-xl px-3 py-2.5 text-left text-sm',
                    activeLesson?.id === lesson.id
                      ? 'bg-brand-50 text-brand-800'
                      : 'hover:bg-slate-50 text-slate-700'
                  )}
                >
                  {done ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />
                  ) : (
                    <PlayCircle className="mt-0.5 h-4 w-4 text-slate-400" />
                  )}
                  <span>
                    <span className="block font-medium">{lesson.title}</span>
                    <span className="text-xs text-slate-500">{lesson.durationMinutes} min</span>
                  </span>
                </button>
              )
            })}
          </div>
        </aside>

        <section className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-slate-100 bg-slate-900 card-shadow">
            <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 text-white">
              <div className="text-center">
                <PlayCircle className="mx-auto h-14 w-14 text-brand-300" />
                <p className="mt-3 text-lg font-semibold">{activeLesson?.title}</p>
                <p className="mt-1 text-sm text-slate-400">
                  {activeLesson?.videoName || 'lesson.mp4'}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 card-shadow">
            <h2 className="text-xl font-semibold text-slate-900">{activeLesson?.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{activeLesson?.description}</p>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-600">
              <FileText className="h-4 w-4" />
              Study material: {activeLesson?.resourceName || 'notes.pdf'}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button
                variant="secondary"
                disabled={activeIndex <= 0}
                onClick={() => setActiveLessonId(lessons[activeIndex - 1]?.id)}
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </Button>
              <Button onClick={handleComplete}>Mark as Complete</Button>
              <Button
                variant="soft"
                disabled={activeIndex >= lessons.length - 1}
                onClick={() => setActiveLessonId(lessons[activeIndex + 1]?.id)}
              >
                Next <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
