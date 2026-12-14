import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ClipboardList, CheckCircle2, Clock3 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { getAttemptsForStudent } from '../../services/quizService'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Badge from '../../components/common/Badge'
import EmptyState from '../../components/common/EmptyState'
import { formatDate } from '../../utils/format'
import { ROUTES } from '../../constants'

export default function Quizzes() {
  const { user } = useAuth()
  const { data } = useAppData()

  const enrolledCourseIds = useMemo(
    () =>
      new Set(
        data.enrollments
          .filter((e) => e.studentId === user?.userId)
          .map((e) => e.courseId)
      ),
    [data.enrollments, user?.userId]
  )

  const attempts = useMemo(
    () => getAttemptsForStudent(data, user?.userId),
    [data, user?.userId]
  )

  const attemptByQuiz = useMemo(() => {
    const map = new Map()
    attempts.forEach((attempt) => {
      const existing = map.get(attempt.quizId)
      if (!existing || attempt.score > existing.score) map.set(attempt.quizId, attempt)
    })
    return map
  }, [attempts])

  const available = data.quizzes.filter(
    (quiz) => enrolledCourseIds.has(quiz.courseId) && !attemptByQuiz.has(quiz.id)
  )
  const completed = data.quizzes
    .filter((quiz) => attemptByQuiz.has(quiz.id))
    .map((quiz) => ({ quiz, attempt: attemptByQuiz.get(quiz.id) }))

  return (
    <div className="space-y-8">
      <PageHeader
        title="Quizzes"
        subtitle="Practice assessments for your enrolled courses."
      />

      <section>
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Available</h2>
        {available.length === 0 ? (
          <EmptyState
            icon={ClipboardList}
            title="No quizzes waiting"
            description="You’re all caught up, or enroll in more courses to unlock quizzes."
            action={
              <Link to={ROUTES.STUDENT.COURSES}>
                <Button variant="secondary">Explore Courses</Button>
              </Link>
            }
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {available.map((quiz) => (
              <div
                key={quiz.id}
                className="card-shadow rounded-2xl border border-slate-100 bg-white p-5"
              >
                <div className="mb-3 flex flex-wrap gap-2">
                  <Badge tone="brand">Available</Badge>
                  <Badge>{quiz.questionCount} questions</Badge>
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{quiz.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{quiz.courseTitle}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Clock3 className="h-3.5 w-3.5" /> {quiz.durationMinutes} min
                  </span>
                  <span>Passing score {quiz.passingScore}%</span>
                  <span>Due {formatDate(quiz.dueDate)}</span>
                </div>
                <div className="mt-5">
                  <Link to={`/student/quizzes/${quiz.id}`}>
                    <Button>Start Quiz</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Completed</h2>
        {completed.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-10 text-center text-sm text-slate-500">
            Completed quiz attempts will appear here.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {completed.map(({ quiz, attempt }) => (
              <div
                key={quiz.id}
                className="card-shadow rounded-2xl border border-slate-100 bg-white p-5"
              >
                <div className="mb-3 flex flex-wrap gap-2">
                  <Badge tone={attempt.passed ? 'success' : 'danger'}>
                    {attempt.passed ? 'Passed' : 'Needs review'}
                  </Badge>
                  <Badge tone="info">{attempt.score}%</Badge>
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{quiz.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{quiz.courseTitle}</p>
                <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  {attempt.correctCount}/{attempt.totalQuestions} correct ·{' '}
                  {formatDate(attempt.completedAt)}
                </div>
                <div className="mt-5">
                  <Link to={`/student/quizzes/${quiz.id}`}>
                    <Button variant="secondary">Review</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
