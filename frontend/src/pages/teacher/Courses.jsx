import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Pencil, PlusCircle, Trash2 } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Badge from '../../components/common/Badge'
import SearchBar from '../../components/common/SearchBar'
import DataTable from '../../components/tables/DataTable'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import CourseThumbnail from '../../components/courses/CourseThumbnail'
import EmptyState from '../../components/common/EmptyState'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { deleteCourse } from '../../services/courseService'
import { ROUTES, COURSE_STATUS } from '../../constants'
import { formatDate } from '../../utils/format'

export default function Courses() {
  const { user } = useAuth()
  const { data, setData, pushToast } = useAppData()
  const [query, setQuery] = useState('')
  const [pendingDelete, setPendingDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const courses = useMemo(() => {
    const list = (data.courses || []).filter((course) => course.teacherId === user?.userId)
    const q = query.trim().toLowerCase()
    if (!q) return list
    return list.filter(
      (course) =>
        course.title.toLowerCase().includes(q) ||
        course.category?.toLowerCase().includes(q) ||
        course.status?.toLowerCase().includes(q)
    )
  }, [data.courses, user?.userId, query])

  async function handleDelete() {
    if (!pendingDelete) return
    setDeleting(true)
    try {
      const next = await deleteCourse(data, pendingDelete.id)
      setData(next)
      pushToast(`“${pendingDelete.title}” deleted`, 'success')
      setPendingDelete(null)
    } catch {
      pushToast('Could not delete course', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const columns = [
    {
      key: 'title',
      header: 'Course',
      render: (row) => (
        <div className="flex items-center gap-3">
          <CourseThumbnail course={row} className="h-11 w-11 shrink-0 text-[10px]" />
          <div>
            <p className="font-medium text-slate-900">{row.title}</p>
            <p className="text-xs text-slate-500">{row.category}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <Badge tone={row.status === COURSE_STATUS.PUBLISHED ? 'success' : 'warning'}>
          {row.status === COURSE_STATUS.PUBLISHED ? 'Published' : 'Draft'}
        </Badge>
      ),
    },
    { key: 'difficulty', header: 'Difficulty' },
    {
      key: 'enrollments',
      header: 'Students',
      render: (row) => row.enrollments || 0,
    },
    {
      key: 'updatedAt',
      header: 'Updated',
      render: (row) => formatDate(row.updatedAt),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) => (
        <div className="flex flex-wrap gap-1">
          <Link to={`/teacher/courses/${row.id}/edit`}>
            <Button size="sm" variant="ghost" aria-label="View">
              <Eye className="h-4 w-4" />
            </Button>
          </Link>
          <Link to={`/teacher/courses/${row.id}/edit`}>
            <Button size="sm" variant="ghost" aria-label="Edit">
              <Pencil className="h-4 w-4" />
            </Button>
          </Link>
          <Button size="sm" variant="ghost" aria-label="Delete" onClick={() => setPendingDelete(row)}>
            <Trash2 className="h-4 w-4 text-red-600" />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Courses"
        subtitle="Create, publish, and manage your teaching catalog."
        actions={
          <Link to={ROUTES.TEACHER.CREATE_COURSE}>
            <Button>
              <PlusCircle className="h-4 w-4" />
              Create Course
            </Button>
          </Link>
        }
      />

      <div className="max-w-md">
        <SearchBar value={query} onChange={setQuery} placeholder="Search courses..." />
      </div>

      {courses.length === 0 && !query ? (
        <EmptyState
          title="No courses yet"
          description="Start by creating your first course for students."
          action={
            <Link to={ROUTES.TEACHER.CREATE_COURSE}>
              <Button>Create Course</Button>
            </Link>
          }
        />
      ) : (
        <div className="card-shadow overflow-hidden rounded-2xl border border-slate-100">
          <DataTable columns={columns} rows={courses} emptyMessage="No courses match your search." />
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete course"
        message={`Delete “${pendingDelete?.title}”? Lessons and quizzes for this course will also be removed.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  )
}
