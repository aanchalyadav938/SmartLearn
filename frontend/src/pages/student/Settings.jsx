import { useState } from 'react'
import { Bell, Lock, Save } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { updateStudentProfile } from '../../services/studentService'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'

export default function Settings() {
  const { user } = useAuth()
  const { data, setData, pushToast } = useAppData()
  const profile = data.profiles?.[user?.userId] || {}

  const [prefs, setPrefs] = useState({
    notifyEmail: profile.notifyEmail ?? true,
    notifyPush: profile.notifyPush ?? true,
    notifyQuizzes: profile.notifyQuizzes ?? true,
    notifyAnnouncements: profile.notifyAnnouncements ?? true,
  })
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [saving, setSaving] = useState(false)

  async function savePreferences(event) {
    event.preventDefault()
    if (!user?.userId) return
    setSaving(true)
    try {
      const next = await updateStudentProfile(data, user.userId, prefs)
      setData(next)
      pushToast('Notification preferences saved', 'success')
    } catch {
      pushToast('Unable to save preferences', 'error')
    } finally {
      setSaving(false)
    }
  }

  function handlePasswordDemo(event) {
    event.preventDefault()
    if (!passwordForm.newPassword || passwordForm.newPassword !== passwordForm.confirmPassword) {
      pushToast('New password and confirmation must match', 'info')
      return
    }
    pushToast('Password updated successfully.', 'success')
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        subtitle="Manage notification preferences and account security options."
      />

      <form
        onSubmit={savePreferences}
        className="card-shadow rounded-2xl border border-slate-100 bg-white p-6"
      >
        <div className="mb-4 flex items-center gap-2">
          <Bell className="h-5 w-5 text-brand-600" />
          <h2 className="text-lg font-semibold text-slate-900">Notification preferences</h2>
        </div>
        <div className="space-y-3">
          {[
            { key: 'notifyEmail', label: 'Email notifications', hint: 'Course updates and reminders' },
            { key: 'notifyPush', label: 'In-app notifications', hint: 'Show alerts in the student portal' },
            { key: 'notifyQuizzes', label: 'Quiz reminders', hint: 'Upcoming and graded quizzes' },
            {
              key: 'notifyAnnouncements',
              label: 'Announcements',
              hint: 'Instructor posts for enrolled courses',
            },
          ].map((item) => (
            <label
              key={item.key}
              className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-slate-100 px-4 py-3"
            >
              <span>
                <span className="block text-sm font-medium text-slate-800">{item.label}</span>
                <span className="text-xs text-slate-500">{item.hint}</span>
              </span>
              <input
                type="checkbox"
                checked={Boolean(prefs[item.key])}
                onChange={(e) =>
                  setPrefs((current) => ({ ...current, [item.key]: e.target.checked }))
                }
                className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              />
            </label>
          ))}
        </div>
        <div className="mt-5">
          <Button type="submit" loading={saving}>
            <Save className="h-4 w-4" /> Save Preferences
          </Button>
        </div>
      </form>

      <form
        onSubmit={handlePasswordDemo}
        className="card-shadow rounded-2xl border border-slate-100 bg-white p-6"
      >
        <div className="mb-4 flex items-center gap-2">
          <Lock className="h-5 w-5 text-brand-600" />
          <h2 className="text-lg font-semibold text-slate-900">Change password</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Current password"
            type="password"
            value={passwordForm.currentPassword}
            onChange={(e) =>
              setPasswordForm((current) => ({
                ...current,
                currentPassword: e.target.value,
              }))
            }
            className="sm:col-span-2"
          />
          <Input
            label="New password"
            type="password"
            value={passwordForm.newPassword}
            onChange={(e) =>
              setPasswordForm((current) => ({
                ...current,
                newPassword: e.target.value,
              }))
            }
          />
          <Input
            label="Confirm new password"
            type="password"
            value={passwordForm.confirmPassword}
            onChange={(e) =>
              setPasswordForm((current) => ({
                ...current,
                confirmPassword: e.target.value,
              }))
            }
          />
        </div>
        <div className="mt-5">
          <Button type="submit" variant="secondary">
            Update Password
          </Button>
        </div>
      </form>
    </div>
  )
}
