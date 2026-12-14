import { useMemo, useState } from 'react'
import PageHeader from '../../components/common/PageHeader'
import SearchBar from '../../components/common/SearchBar'
import DataTable from '../../components/tables/DataTable'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import { useAppData } from '../../context/AppDataContext'
import { setTeacherStatus } from '../../services/adminService'

export default function Teachers() {
  const { data, setData, pushToast } = useAppData()
  const [search, setSearch] = useState('')

  const rows = useMemo(() => {
    const q = search.toLowerCase()
    return data.teachers.filter(
      (teacher) =>
        !q ||
        teacher.displayName.toLowerCase().includes(q) ||
        teacher.email.toLowerCase().includes(q) ||
        teacher.specialization.toLowerCase().includes(q)
    )
  }, [data.teachers, search])

  async function updateTeacher(teacherId, updates, message) {
    const next = await setTeacherStatus(data, teacherId, updates)
    setData(next)
    pushToast(message, 'success')
  }

  const columns = [
    { key: 'id', header: 'Teacher ID' },
    { key: 'displayName', header: 'Name' },
    { key: 'email', header: 'Email' },
    { key: 'specialization', header: 'Specialization' },
    { key: 'courseCount', header: 'Courses' },
    {
      key: 'approvalStatus',
      header: 'Approval',
      render: (row) => (
        <Badge
          tone={
            row.approvalStatus === 'approved'
              ? 'success'
              : row.approvalStatus === 'pending'
                ? 'warning'
                : 'danger'
          }
        >
          {row.approvalStatus}
        </Badge>
      ),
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
        <div className="flex flex-wrap gap-2">
          {row.approvalStatus === 'pending' && (
            <>
              <Button
                size="sm"
                variant="success"
                onClick={() =>
                  updateTeacher(
                    row.id,
                    { approvalStatus: 'approved', status: 'active' },
                    'Teacher approved'
                  )
                }
              >
                Approve
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={() =>
                  updateTeacher(row.id, { approvalStatus: 'rejected', status: 'inactive' }, 'Teacher rejected')
                }
              >
                Reject
              </Button>
            </>
          )}
          <Button
            size="sm"
            variant={row.status === 'active' ? 'danger' : 'success'}
            onClick={() =>
              updateTeacher(
                row.id,
                { status: row.status === 'active' ? 'inactive' : 'active' },
                row.status === 'active' ? 'Teacher deactivated' : 'Teacher activated'
              )
            }
          >
            {row.status === 'active' ? 'Deactivate' : 'Activate'}
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Manage Teachers" subtitle="Approve, reject and manage teacher accounts." />
      <SearchBar value={search} onChange={setSearch} placeholder="Search teachers..." />
      <DataTable columns={columns} rows={rows} />
    </div>
  )
}
