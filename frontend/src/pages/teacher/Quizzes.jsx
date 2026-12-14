import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PlusCircle, Trash2 } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Badge from '../../components/common/Badge'
import DataTable from '../../components/tables/DataTable'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import EmptyState from '../../components/common/EmptyState'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { deleteQuiz } from '../../services/quizService'
import { ROUTES } from '../../constants'
import { formatDate } from '../../utils/format'

export default function Quizzes() {
  const { user } = useAuth()
  const { data, setData, pushToast } = useAppData()
  const [pendingDelete, setPendingDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const quizzes = useMemo(() => {
    const courseIds = new Set(
      (data.courses || [])
        .filter((course) => course.teacherId === user?.userId)
        .map((course) => course.id)
    )
    return (data.quizzes || []).filter(
      (quiz) => quiz.teacherId === user?.userId || courseIds.has(quiz.courseId)
    )
  }, [data.quizzes, data.courses, user?.userId])

  async function handleDelete() {
    if (!pendingDelete) return
    setDeleting(true)
    try {
      const next = await deleteQuiz(data, pendingDelete.id)
      setData(next)
      pushToast('Quiz deleted', 'success')
      setPendingDelete(null)
    } catch {
      pushToast('Could not delete quiz', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const columns = [
    {
      key: 'title',
      header: 'Quiz',
      render: (row) => (
        <div>
          <p className="font-medium text-slate-900">{row.title}</p>
          <p className="text-xs text-slate-500">{row.courseTitle}</p>
        </div>
      ),
    },
    {
      key: 'questionCount',
      header: 'Questions',
      render: (row) => row.questionCount || row.questions?.length || 0,
    },
    {
      key: 'durationMinutes',
      header: 'Duration',
      render: (row) => `${row.durationMinutes} min`,
    },
    {
      key: 'passingScore',
      header: 'Passing',
      render: (row) => `${row.passingScore}%`,
    },
    {
      key: 'dueDate',
      header: 'Due',
      render: (row) => formatDate(row.dueDate),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <Badge tone="brand">{row.status || 'available'}</Badge>,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) => (
        <Button size="sm" variant="ghost" onClick={() => setPendingDelete(row)}>
          <Trash2 className="h-4 w-4 text-red-600" />
        </Button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage Quizzes"
        subtitle="Assessments linked to your courses."
        actions={
          <Link to={ROUTES.TEACHER.CREATE_QUIZ}>
            <Button>
              <PlusCircle className="h-4 w-4" />
              Create Quiz
            </Button>
          </Link>
        }
      />

      {quizzes.length === 0 ? (
        <EmptyState
          title="No quizzes yet"
          description="Create a quiz to assess student understanding."
          action={
            <Link to={ROUTES.TEACHER.CREATE_QUIZ}>
              <Button>Create Quiz</Button>
            </Link>
          }
        />
      ) : (
        <div className="card-shadow overflow-hidden rounded-2xl border border-slate-100">
          <DataTable columns={columns} rows={quizzes} />
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete quiz"
        message={`Delete “${pendingDelete?.title}”? Student attempts for this quiz will remain in history.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  )
}
