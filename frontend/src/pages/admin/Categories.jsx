import { useState } from 'react'
import PageHeader from '../../components/common/PageHeader'
import Input from '../../components/common/Input'
import Textarea from '../../components/common/Textarea'
import Button from '../../components/common/Button'
import DataTable from '../../components/tables/DataTable'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import { useAppData } from '../../context/AppDataContext'
import { deleteCategory, saveCategory } from '../../services/adminService'

export default function Categories() {
  const { data, setData, pushToast } = useAppData()
  const [form, setForm] = useState({ id: '', name: '', description: '' })
  const [deleteId, setDeleteId] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    if (!form.name.trim()) return
    const next = await saveCategory(data, {
      id: form.id || undefined,
      name: form.name.trim(),
      description: form.description.trim(),
      courseCount:
        form.id
          ? data.categories.find((item) => item.id === form.id)?.courseCount || 0
          : data.courses.filter((course) => course.category === form.name.trim()).length,
    })
    setData(next)
    setForm({ id: '', name: '', description: '' })
    pushToast(form.id ? 'Category updated' : 'Category added', 'success')
  }

  async function confirmDelete() {
    const next = await deleteCategory(data, deleteId)
    setData(next)
    setDeleteId(null)
    pushToast('Category deleted', 'success')
  }

  const columns = [
    { key: 'name', header: 'Category' },
    { key: 'description', header: 'Description' },
    { key: 'courseCount', header: 'Courses' },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              setForm({ id: row.id, name: row.name, description: row.description || '' })
            }
          >
            Edit
          </Button>
          <Button size="sm" variant="danger" onClick={() => setDeleteId(row.id)}>
            Delete
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Course Categories" subtitle="Maintain the course category taxonomy." />
      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-2xl border border-slate-100 bg-white p-5 card-shadow md:grid-cols-2"
      >
        <Input
          label="Category name"
          value={form.name}
          onChange={(e) => setForm((c) => ({ ...c, name: e.target.value }))}
        />
        <div className="md:col-span-2">
          <Textarea
            label="Description"
            value={form.description}
            onChange={(e) => setForm((c) => ({ ...c, description: e.target.value }))}
          />
        </div>
        <div className="flex gap-2">
          <Button type="submit">{form.id ? 'Update category' : 'Add category'}</Button>
          {form.id && (
            <Button
              type="button"
              variant="secondary"
              onClick={() => setForm({ id: '', name: '', description: '' })}
            >
              Cancel edit
            </Button>
          )}
        </div>
      </form>
      <DataTable columns={columns} rows={data.categories} />
      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete category?"
        message="This category will be permanently removed."
        onCancel={() => setDeleteId(null)}
        onConfirm={confirmDelete}
      />
    </div>
  )
}
