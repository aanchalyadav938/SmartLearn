import { useState } from 'react'
import { User } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { updateStudentProfile } from '../../services/studentService'
import PageHeader from '../../components/common/PageHeader'
import Avatar from '../../components/common/Avatar'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Textarea from '../../components/common/Textarea'
import Badge from '../../components/common/Badge'

export default function Profile() {
  const { user } = useAuth()
  const { data, setData, pushToast } = useAppData()
  const student =
    data.students.find((item) => item.id === user?.userId) || null
  const profile = data.profiles?.[user?.userId] || {}

  const [form, setForm] = useState({
    displayName: profile.displayName || student?.displayName || user?.displayName || '',
    email: profile.email || student?.email || user?.email || '',
    department: profile.department || student?.department || '',
    interests: (profile.interests || student?.interests || []).join(', '),
    bio: profile.bio || '',
  })
  const [saving, setSaving] = useState(false)

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function handleSave(event) {
    event.preventDefault()
    if (!user?.userId) return
    setSaving(true)
    try {
      const interests = form.interests
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
      const next = await updateStudentProfile(data, user.userId, {
        displayName: form.displayName.trim(),
        email: form.email.trim(),
        department: form.department.trim(),
        interests,
        bio: form.bio.trim(),
      })
      setData(next)
      pushToast('Profile updated', 'success')
    } catch {
      pushToast('Unable to update profile', 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <PageHeader
        title="My Profile"
        subtitle="Keep your student profile up to date for a better learning experience."
      />

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="card-shadow rounded-2xl border border-slate-100 bg-white p-6 text-center">
          <Avatar name={form.displayName || 'Student'} size="xl" className="mx-auto" />
          <h2 className="mt-4 text-xl font-semibold text-slate-900">
            {form.displayName || 'Student'}
          </h2>
          <p className="mt-1 text-sm text-slate-500">{form.email}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Badge tone="brand">Student</Badge>
            {student?.status && <Badge tone="success">{student.status}</Badge>}
          </div>
          <dl className="mt-6 space-y-3 text-left text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-slate-500">Username</dt>
              <dd className="font-medium text-slate-800">{user?.username || '—'}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-500">Department</dt>
              <dd className="font-medium text-slate-800">{form.department || '—'}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-500">Enrollments</dt>
              <dd className="font-medium text-slate-800">
                {data.enrollments.filter((e) => e.studentId === user?.userId).length}
              </dd>
            </div>
          </dl>
        </aside>

        <form
          onSubmit={handleSave}
          className="card-shadow space-y-4 rounded-2xl border border-slate-100 bg-white p-6"
        >
          <div className="mb-2 flex items-center gap-2 text-slate-700">
            <User className="h-5 w-5 text-brand-600" />
            <h3 className="font-semibold">Edit profile</h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Display name"
              value={form.displayName}
              onChange={(e) => updateField('displayName', e.target.value)}
              required
            />
            <Input
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              required
            />
          </div>
          <Input
            label="Department"
            value={form.department}
            onChange={(e) => updateField('department', e.target.value)}
          />
          <Input
            label="Interests"
            value={form.interests}
            onChange={(e) => updateField('interests', e.target.value)}
            hint="Comma-separated topics, e.g. Python, Web Development"
          />
          <Textarea
            label="Bio"
            value={form.bio}
            onChange={(e) => updateField('bio', e.target.value)}
            placeholder="Share a short introduction about your learning goals."
          />
          <div className="flex justify-end">
            <Button type="submit" loading={saving}>
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
