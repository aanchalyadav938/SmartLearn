import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, XCircle } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Badge from '../../components/common/Badge'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { submitQuizAttempt } from '../../services/quizService'
import { ROUTES } from '../../constants'
import { classNames } from '../../utils/format'

export default function QuizTake() {
  const { quizId } = useParams()
  const { user } = useAuth()
  const { data, setData, pushToast } = useAppData()
  const quiz = data.quizzes.find((item) => item.id === quizId)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState(null)

  const answeredCount = useMemo(
    () => Object.keys(answers).filter((key) => answers[key] != null).length,
    [answers]
  )

  if (!quiz) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center card-shadow">
        <h1 className="text-xl font-semibold">Quiz not found</h1>
        <Link to={ROUTES.STUDENT.QUIZZES} className="mt-3 inline-block text-brand-700">
          Back to quizzes
        </Link>
      </div>
    )
  }

  const question = quiz.questions[index]

  async function handleSubmit() {
    if (!user?.userId) return
    if (answeredCount < quiz.questions.length) {
      pushToast('Please answer all questions before submitting', 'info')
      setConfirmOpen(false)
      return
    }
    setSubmitting(true)
    try {
      const answerArray = quiz.questions.map((_, qIndex) =>
        answers[qIndex] == null ? -1 : answers[qIndex]
      )
      const response = await submitQuizAttempt(data, {
        quizId: quiz.id,
        studentId: user.userId,
        answers: answerArray,
      })
      setData(response.data)
      setResult(response.attempt)
      pushToast(`Quiz submitted · Score ${response.attempt.score}%`, 'success')
      setConfirmOpen(false)
    } catch (error) {
      pushToast(error.message || 'Unable to submit quiz', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  if (result) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Quiz results"
          subtitle={quiz.title}
          actions={
            <Link to={ROUTES.STUDENT.QUIZZES}>
              <Button variant="secondary">Back to quizzes</Button>
            </Link>
          }
        />
        <div className="rounded-2xl border border-slate-100 bg-white p-6 card-shadow">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-3xl font-bold text-slate-900">{result.score}%</p>
            <Badge tone={result.passed ? 'success' : 'danger'}>
              {result.passed ? 'Passed' : 'Needs improvement'}
            </Badge>
          </div>
          <p className="mt-2 text-sm text-slate-500">
            {result.correctCount} of {result.totalQuestions} correct · Passing score{' '}
            {quiz.passingScore}%
          </p>
        </div>
        <div className="space-y-3">
          {quiz.questions.map((item, qIndex) => {
            const selected = result.answers[qIndex]
            const correct = item.correctIndex
            return (
              <div key={item.id} className="rounded-2xl border border-slate-100 bg-white p-5">
                <p className="font-medium text-slate-900">
                  {qIndex + 1}. {item.text}
                </p>
                <div className="mt-3 space-y-2">
                  {item.options.map((option, optionIndex) => {
                    const isCorrect = optionIndex === correct
                    const isSelected = optionIndex === selected
                    return (
                      <div
                        key={option}
                        className={classNames(
                          'flex items-center gap-2 rounded-xl px-3 py-2 text-sm',
                          isCorrect
                            ? 'bg-emerald-50 text-emerald-800'
                            : isSelected
                              ? 'bg-red-50 text-red-700'
                              : 'bg-slate-50 text-slate-600'
                        )}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : isSelected ? (
                          <XCircle className="h-4 w-4" />
                        ) : (
                          <span className="h-4 w-4" />
                        )}
                        {option}
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <PageHeader
        title={quiz.title}
        subtitle={`${quiz.courseTitle} · ${quiz.durationMinutes} minutes · ${quiz.questionCount} questions`}
      />
      <div className="flex flex-wrap gap-2">
        {quiz.questions.map((item, qIndex) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(qIndex)}
            className={classNames(
              'h-9 w-9 rounded-lg text-sm font-medium',
              index === qIndex
                ? 'bg-brand-600 text-white'
                : answers[qIndex] != null
                  ? 'bg-brand-50 text-brand-700'
                  : 'bg-slate-100 text-slate-600'
            )}
          >
            {qIndex + 1}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 card-shadow">
        <p className="text-sm text-slate-500">
          Question {index + 1} of {quiz.questions.length}
        </p>
        <h2 className="mt-2 text-lg font-semibold text-slate-900">{question.text}</h2>
        <div className="mt-5 space-y-2">
          {question.options.map((option, optionIndex) => (
            <label
              key={option}
              className={classNames(
                'flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm',
                answers[index] === optionIndex
                  ? 'border-brand-500 bg-brand-50'
                  : 'border-slate-200 hover:bg-slate-50'
              )}
            >
              <input
                type="radio"
                name={`q-${question.id}`}
                checked={answers[index] === optionIndex}
                onChange={() => setAnswers((current) => ({ ...current, [index]: optionIndex }))}
              />
              {option}
            </label>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap justify-between gap-2">
          <Button variant="secondary" disabled={index === 0} onClick={() => setIndex((value) => value - 1)}>
            Previous
          </Button>
          {index < quiz.questions.length - 1 ? (
            <Button onClick={() => setIndex((value) => value + 1)}>Next</Button>
          ) : (
            <Button onClick={() => setConfirmOpen(true)}>Submit quiz</Button>
          )}
        </div>
      </div>
      <p className="text-sm text-slate-500">
        Answered {answeredCount}/{quiz.questions.length}
      </p>

      <ConfirmDialog
        open={confirmOpen}
        title="Submit quiz?"
        message="You will see your score and answer review immediately after submission."
        confirmLabel="Submit"
        tone="primary"
        loading={submitting}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleSubmit}
      />
    </div>
  )
}
