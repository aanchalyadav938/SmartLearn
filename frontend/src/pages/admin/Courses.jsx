import { useMemo, useState } from 'react'
import PageHeader from '../../components/common/PageHeader'
import SearchBar from '../../components/common/SearchBar'
import DataTable from '../../components/tables/DataTable'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import CourseThumbnail from '../../components/courses/CourseThumbnail'
import { useAppData } from '../../context/AppDataContext'
import { setCourseStatus } from '../../services/adminService'

export default function Courses() {
  const { data, setData, pushToast } = useAppData()
  const [search, setSearch] = useState('')

  const rows = useMemo(() => {
    const q = search.toLowerCase()
    return data.courses.filter(
      (course) =>
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.teacherName.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q)
    )
  }, [data.courses, search])

  async function togglePublish(course) {
    const status = course.status === 'published' ? 'draft' : 'published'
    const next = await setCourseStatus(data, course.id, status)
    setData(next)
    pushToast(status === 'published' ? 'Course published' : 'Course unpublished', 'success')
  }

  const columns = [
    {
      key: 'title',
      header: 'Course',
      render: (row) => (
        <div className="flex items-center gap-3">
          <CourseThumbnail course={row} className="h-12 w-16 rounded-xl text-xs" />
          <div>
            <p className="font-medium text-slate-900">{row.title}</p>
            <p className="text-xs text-slate-500">{row.teacherName}</p>
          </div>
        </div>
      ),
    },
    { key: 'category', header: 'Category' },
    { key: 'enrollments', header: 'Enrollments' },
    {
      key: 'rating',
      header: 'Rating',
      render: (row) => (row.rating ? row.rating.toFixed(1) : '—'),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <Badge tone={row.status === 'published' ? 'success' : 'warning'}>{row.status}</Badge>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) => (
        <div className="flex gap-2">
          <Button size="sm" variant="ghost">
            View
          </Button>
          <Button size="sm" variant="soft" onClick={() => togglePublish(row)}>
            {row.status === 'published' ? 'Unpublish' : 'Publish'}
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Manage Courses" subtitle="Publish or unpublish courses across the platform." />
      <SearchBar value={search} onChange={setSearch} placeholder="Search courses..." />
      <DataTable columns={columns} rows={rows} />
    </div>
  )
}
