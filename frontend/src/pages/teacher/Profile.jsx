import { useState } from 'react'
import PageHeader from '../../components/common/PageHeader'
import Input from '../../components/common/Input'
import Textarea from '../../components/common/Textarea'
import Button from '../../components/common/Button'
import Avatar from '../../components/common/Avatar'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { updateTeacherProfile } from '../../services/teacherService'

export default function Profile() {
  const { user } = useAuth()
  const { data, setData, pushToast } = useAppData()
  const profile = data.profiles[user.userId] || {}
  const [form, setForm] = useState({
    displayName: profile.displayName || user.displayName,
    email: profile.email || user.email,
    qualifications: profile.qualifications || '',
    expertise: (profile.expertise || []).join(', '),
    biography: profile.biography || '',
  })
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    try {
      const next = await updateTeacherProfile(data, user.userId, {
        ...form,
        expertise: form.expertise.split(',').map((item) => item.trim()).filter(Boolean),
      })
      setData(next)
      pushToast('Teacher profile updated', 'success')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader title="My Profile" subtitle="Manage your instructor profile." />
      <div className="rounded-2xl border border-slate-100 bg-white p-6 card-shadow">
        <div className="mb-6 flex items-center gap-4">
          <Avatar name={form.displayName} size="lg" />
          <div>
            <p className="font-semibold text-slate-900">{form.displayName}</p>
            <p className="text-sm text-slate-500">Teacher ID: {user.userId}</p>
          </div>
        </div>
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <Input label="Full name" value={form.displayName} onChange={(e) => setForm((c) => ({ ...c, displayName: e.target.value }))} />
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm((c) => ({ ...c, email: e.target.value }))} />
          <Input label="Qualifications" value={form.qualifications} onChange={(e) => setForm((c) => ({ ...c, qualifications: e.target.value }))} />
          <Input label="Expertise" value={form.expertise} onChange={(e) => setForm((c) => ({ ...c, expertise: e.target.value }))} hint="Comma-separated" />
          <Textarea label="Biography" value={form.biography} onChange={(e) => setForm((c) => ({ ...c, biography: e.target.value }))} />
          <Button type="submit" loading={loading}>Save profile</Button>
        </form>
      </div>
    </div>
  )
}
