import { useMemo, useState } from 'react'
import PageHeader from '../../components/common/PageHeader'
import SearchBar from '../../components/common/SearchBar'
import Button from '../../components/common/Button'
import Badge from '../../components/common/Badge'
import DataTable from '../../components/tables/DataTable'
import ProgressBar from '../../components/common/ProgressBar'
import EmptyState from '../../components/common/EmptyState'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { formatDate } from '../../utils/format'

const PAGE_SIZE = 8

export default function Students() {
  const { user } = useAuth()
  const { data } = useAppData()
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  const rows = useMemo(() => {
    const courseMap = Object.fromEntries(
      (data.courses || [])
        .filter((course) => course.teacherId === user?.userId)
        .map((course) => [course.id, course])
    )
    const studentMap = Object.fromEntries((data.students || []).map((student) => [student.id, student]))

    return (data.enrollments || [])
      .filter((enrollment) => courseMap[enrollment.courseId])
      .map((enrollment) => {
        const student = studentMap[enrollment.studentId]
        const course = courseMap[enrollment.courseId]
        return {
          id: enrollment.id,
          studentId: enrollment.studentId,
          studentName: student?.displayName || enrollment.studentId,
          email: student?.email || '—',
          department: student?.department || '—',
          courseTitle: course?.title || enrollment.courseId,
          progress: enrollment.progress || 0,
          status: enrollment.status,
          enrolledAt: enrollment.enrolledAt,
          lastAccessedAt: enrollment.lastAccessedAt,
        }
      })
      .sort((a, b) => String(b.enrolledAt).localeCompare(String(a.enrolledAt)))
  }, [data.courses, data.enrollments, data.students, user?.userId])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return rows
    return rows.filter(
      (row) =>
        row.studentName.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        row.courseTitle.toLowerCase().includes(q) ||
        row.studentId.toLowerCase().includes(q)
    )
  }, [rows, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageRows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const columns = [
    {
      key: 'studentName',
      header: 'Student',
      render: (row) => (
        <div>
          <p className="font-medium text-slate-900">{row.studentName}</p>
          <p className="text-xs text-slate-500">{row.email}</p>
        </div>
      ),
    },
    { key: 'department', header: 'Department' },
    { key: 'courseTitle', header: 'Course' },
    {
      key: 'progress',
      header: 'Progress',
      render: (row) => (
        <div className="min-w-[140px]">
          <ProgressBar value={row.progress} />
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <Badge tone={row.status === 'completed' ? 'success' : 'info'}>
          {row.status === 'completed' ? 'Completed' : 'In progress'}
        </Badge>
      ),
    },
    {
      key: 'enrolledAt',
      header: 'Enrolled',
      render: (row) => formatDate(row.enrolledAt),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Enrolled Students"
        subtitle="Students taking your courses and their progress."
      />

      <div className="max-w-md">
        <SearchBar
          value={query}
          onChange={(value) => {
            setQuery(value)
            setPage(1)
          }}
          placeholder="Search by student, email, or course..."
        />
      </div>

      {rows.length === 0 ? (
        <EmptyState
          title="No enrollments yet"
          description="Students will appear here once they enroll in your courses."
        />
      ) : (
        <>
          <div className="card-shadow overflow-hidden rounded-2xl border border-slate-100">
            <DataTable columns={columns} rows={pageRows} emptyMessage="No students match your search." />
          </div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-slate-500">
              Showing {pageRows.length} of {filtered.length} enrollments
            </p>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                disabled={currentPage <= 1}
                onClick={() => setPage((value) => Math.max(1, value - 1))}
              >
                Previous
              </Button>
              <span className="text-sm text-slate-600">
                Page {currentPage} / {totalPages}
              </span>
              <Button
                size="sm"
                variant="secondary"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
              >
                Next
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
