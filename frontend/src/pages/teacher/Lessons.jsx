import { useEffect, useMemo, useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Select from '../../components/common/Select'
import Textarea from '../../components/common/Textarea'
import Modal from '../../components/common/Modal'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import DataTable from '../../components/tables/DataTable'
import EmptyState from '../../components/common/EmptyState'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { upsertLesson, deleteLesson } from '../../services/courseService'
import { generateId } from '../../utils/storage'

const emptyLesson = {
  id: '',
  title: '',
  description: '',
  order: 1,
  durationMinutes: 20,
  videoName: '',
  resourceName: '',
}

export default function Lessons() {
  const { user } = useAuth()
  const { data, setData, pushToast } = useAppData()
  const teacherCourses = useMemo(
    () => (data.courses || []).filter((course) => course.teacherId === user?.userId),
    [data.courses, user?.userId]
  )
  const [courseId, setCourseId] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(emptyLesson)
  const [saving, setSaving] = useState(false)
  const [pendingDelete, setPendingDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!courseId && teacherCourses[0]?.id) {
      setCourseId(teacherCourses[0].id)
    } else if (courseId && !teacherCourses.some((course) => course.id === courseId)) {
      setCourseId(teacherCourses[0]?.id || '')
    }
  }, [teacherCourses, courseId])

  const activeCourseId = courseId || teacherCourses[0]?.id || ''

  const lessons = useMemo(
    () =>
      (data.lessons || [])
        .filter((lesson) => lesson.courseId === activeCourseId)
        .sort((a, b) => a.order - b.order),
    [data.lessons, activeCourseId]
  )

  function openCreate() {
    setForm({
      ...emptyLesson,
      order: lessons.length + 1,
      id: '',
    })
    setModalOpen(true)
  }

  function openEdit(lesson) {
    setForm({ ...lesson })
    setModalOpen(true)
  }

  async function handleSave() {
    if (!activeCourseId) {
      pushToast('Select a course first', 'error')
      return
    }
    if (!form.title.trim()) {
      pushToast('Lesson title is required', 'error')
      return
    }
    setSaving(true)
    try {
      const lesson = {
        ...form,
        id: form.id || generateId('LES'),
        courseId: activeCourseId,
        title: form.title.trim(),
        description: form.description.trim(),
        order: Number(form.order) || lessons.length + 1,
        durationMinutes: Number(form.durationMinutes) || 20,
        videoName: form.videoName.trim(),
        resourceName: form.resourceName.trim(),
      }
      const next = await upsertLesson(data, lesson)
      setData(next)
      pushToast(form.id ? 'Lesson updated' : 'Lesson added', 'success')
      setModalOpen(false)
    } catch {
      pushToast('Could not save lesson', 'error')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!pendingDelete) return
    setDeleting(true)
    try {
      const next = await deleteLesson(data, pendingDelete.id)
      setData(next)
      pushToast('Lesson deleted', 'success')
      setPendingDelete(null)
    } catch {
      pushToast('Could not delete lesson', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const columns = [
    { key: 'order', header: 'Order' },
    {
      key: 'title',
      header: 'Lesson',
      render: (row) => (
        <div>
          <p className="font-medium text-slate-900">{row.title}</p>
          <p className="text-xs text-slate-500 line-clamp-1">{row.description}</p>
        </div>
      ),
    },
    {
      key: 'durationMinutes',
      header: 'Duration',
      render: (row) => `${row.durationMinutes} min`,
    },
    {
      key: 'videoName',
      header: 'Video file',
      render: (row) => row.videoName || '—',
    },
    {
      key: 'resourceName',
      header: 'Resource',
      render: (row) => row.resourceName || '—',
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) => (
        <div className="flex gap-1">
          <Button size="sm" variant="ghost" onClick={() => openEdit(row)}>
            <Pencil className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setPendingDelete(row)}>
            <Trash2 className="h-4 w-4 text-red-600" />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage Lessons"
        subtitle="Organize lesson content for each of your courses."
        actions={
          <Button onClick={openCreate} disabled={!activeCourseId}>
            <Plus className="h-4 w-4" />
            Add Lesson
          </Button>
        }
      />

      <div className="card-shadow rounded-2xl border border-slate-100 bg-white p-5">
        <div className="max-w-md">
          <Select
            label="Course"
            name="courseId"
            value={activeCourseId}
            onChange={(event) => setCourseId(event.target.value)}
            options={teacherCourses.map((course) => ({ value: course.id, label: course.title }))}
            placeholder={teacherCourses.length ? undefined : 'No courses available'}
          />
        </div>
      </div>

      {!activeCourseId ? (
        <EmptyState title="No courses" description="Create a course before adding lessons." />
      ) : lessons.length === 0 ? (
        <EmptyState
          title="No lessons yet"
          description="Add your first lesson for this course."
          action={
            <Button onClick={openCreate}>
              <Plus className="h-4 w-4" />
              Add Lesson
            </Button>
          }
        />
      ) : (
        <div className="card-shadow overflow-hidden rounded-2xl border border-slate-100">
          <DataTable columns={columns} rows={lessons} />
        </div>
      )}

      <Modal
        open={modalOpen}
        title={form.id ? 'Edit Lesson' : 'Add Lesson'}
        onClose={() => setModalOpen(false)}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button loading={saving} onClick={handleSave}>
              Save Lesson
            </Button>
          </>
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <Input
              label="Title"
              value={form.title}
              onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
            />
          </div>
          <div className="md:col-span-2">
            <Textarea
              label="Description"
              value={form.description}
              onChange={(event) =>
                setForm((current) => ({ ...current, description: event.target.value }))
              }
            />
          </div>
          <Input
            label="Order"
            type="number"
            min="1"
            value={form.order}
            onChange={(event) => setForm((current) => ({ ...current, order: event.target.value }))}
          />
          <Input
            label="Duration (minutes)"
            type="number"
            min="1"
            value={form.durationMinutes}
            onChange={(event) =>
              setForm((current) => ({ ...current, durationMinutes: event.target.value }))
            }
          />
          <Input
            label="Video file name"
            value={form.videoName}
            onChange={(event) => setForm((current) => ({ ...current, videoName: event.target.value }))}
            placeholder="lesson-intro.mp4"
          />
          <Input
            label="Resource file name"
            value={form.resourceName}
            onChange={(event) =>
              setForm((current) => ({ ...current, resourceName: event.target.value }))
            }
            placeholder="lesson-notes.pdf"
          />
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Enter the intended video or resource file name for this lesson.
        </p>
      </Modal>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete lesson"
        message={`Delete “${pendingDelete?.title}”? This cannot be undone.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  )
}
