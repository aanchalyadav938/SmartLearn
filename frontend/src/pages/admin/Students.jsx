import { useMemo, useState } from 'react'
import PageHeader from '../../components/common/PageHeader'
import SearchBar from '../../components/common/SearchBar'
import DataTable from '../../components/tables/DataTable'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import { useAppData } from '../../context/AppDataContext'
import { setStudentStatus } from '../../services/adminService'
import { formatDate } from '../../utils/format'

export default function Students() {
  const { data, setData, pushToast } = useAppData()
  const [search, setSearch] = useState('')

  const rows = useMemo(() => {
    const q = search.toLowerCase()
    return data.students.filter(
      (student) =>
        !q ||
        student.displayName.toLowerCase().includes(q) ||
        student.email.toLowerCase().includes(q) ||
        student.id.toLowerCase().includes(q)
    )
  }, [data.students, search])

  async function toggleStatus(student) {
    const status = student.status === 'active' ? 'inactive' : 'active'
    const next = await setStudentStatus(data, student.id, status)
    setData(next)
    pushToast(`Student ${status === 'active' ? 'activated' : 'deactivated'}`, 'success')
  }

  const columns = [
    { key: 'id', header: 'Student ID' },
    { key: 'displayName', header: 'Name' },
    { key: 'email', header: 'Email' },
    { key: 'enrollmentCount', header: 'Enrollments' },
    {
      key: 'registeredAt',
      header: 'Registered',
      render: (row) => formatDate(row.registeredAt),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <Badge tone={row.status === 'active' ? 'success' : 'danger'}>{row.status}</Badge>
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
          <Button
            size="sm"
            variant={row.status === 'active' ? 'danger' : 'success'}
            onClick={() => toggleStatus(row)}
          >
            {row.status === 'active' ? 'Deactivate' : 'Activate'}
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Manage Students" subtitle="Activate or deactivate student accounts." />
      <SearchBar value={search} onChange={setSearch} placeholder="Search students..." />
      <DataTable columns={columns} rows={rows} />
    </div>
  )
}
