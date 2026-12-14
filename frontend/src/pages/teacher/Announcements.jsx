import { useState } from 'react'
import PageHeader from '../../components/common/PageHeader'
import Input from '../../components/common/Input'
import Textarea from '../../components/common/Textarea'
import Select from '../../components/common/Select'
import Button from '../../components/common/Button'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { deleteAnnouncement, saveAnnouncement } from '../../services/teacherService'
import { formatDateTime } from '../../utils/format'

export default function Announcements() {
  const { user } = useAuth()
  const { data, setData, pushToast } = useAppData()
  const myCourses = data.courses.filter((course) => course.teacherId === user.userId)
  const announcements = data.announcements.filter((item) => item.teacherId === user.userId)
  const [form, setForm] = useState({ courseId: '', title: '', message: '' })
  const [deleteId, setDeleteId] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    const course = myCourses.find((item) => item.id === form.courseId)
    if (!course || !form.title.trim() || !form.message.trim()) return
    const next = await saveAnnouncement(data, {
      courseId: form.courseId,
      courseTitle: course.title,
      teacherId: user.userId,
      teacherName: user.displayName,
      title: form.title.trim(),
      message: form.message.trim(),
    })
    setData(next)
    setForm({ courseId: '', title: '', message: '' })
    pushToast('Announcement published', 'success')
  }

  async function confirmDelete() {
    const next = await deleteAnnouncement(data, deleteId)
    setData(next)
    setDeleteId(null)
    pushToast('Announcement deleted', 'success')
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Announcements"
        subtitle="Publish course updates that appear in student notifications."
      />
      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-2xl border border-slate-100 bg-white p-5 card-shadow md:grid-cols-2"
      >
        <Select
          label="Course"
          value={form.courseId}
          onChange={(e) => setForm((c) => ({ ...c, courseId: e.target.value }))}
          placeholder="Select course"
          options={myCourses.map((course) => ({ value: course.id, label: course.title }))}
        />
        <Input
          label="Title"
          value={form.title}
          onChange={(e) => setForm((c) => ({ ...c, title: e.target.value }))}
        />
        <div className="md:col-span-2">
          <Textarea
            label="Message"
            value={form.message}
            onChange={(e) => setForm((c) => ({ ...c, message: e.target.value }))}
          />
        </div>
        <div>
          <Button type="submit">Publish announcement</Button>
        </div>
      </form>

      <div className="space-y-3">
        {announcements.map((item) => (
          <div key={item.id} className="rounded-2xl border border-slate-100 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs text-slate-500">{item.courseTitle}</p>
                <h3 className="mt-1 font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.message}</p>
                <p className="mt-2 text-xs text-slate-400">{formatDateTime(item.createdAt)}</p>
              </div>
              <Button variant="danger" size="sm" onClick={() => setDeleteId(item.id)}>
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete announcement?"
        message="This announcement will be permanently removed."
        onCancel={() => setDeleteId(null)}
        onConfirm={confirmDelete}
      />
    </div>
  )
}
