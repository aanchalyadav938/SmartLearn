import { useState } from 'react'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { updateTeacherProfile } from '../../services/teacherService'

export default function Settings() {
  const { user } = useAuth()
  const { data, setData, pushToast } = useAppData()
  const profile = data.profiles[user.userId] || {}
  const [notifyEmail, setNotifyEmail] = useState(profile.notifyEmail !== false)
  const [notifyPush, setNotifyPush] = useState(profile.notifyPush !== false)

  async function save() {
    const next = await updateTeacherProfile(data, user.userId, { notifyEmail, notifyPush })
    setData(next)
    pushToast('Settings saved', 'success')
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader title="Settings" subtitle="Teacher notification preferences." />
      <div className="rounded-2xl border border-slate-100 bg-white p-6 card-shadow space-y-3">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={notifyEmail} onChange={(e) => setNotifyEmail(e.target.checked)} />
          Email notifications for enrollments and discussions
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={notifyPush} onChange={(e) => setNotifyPush(e.target.checked)} />
          In-app notifications
        </label>
        <Button onClick={save}>Save settings</Button>
      </div>
    </div>
  )
}
