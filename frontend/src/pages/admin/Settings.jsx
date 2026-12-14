import { useState } from 'react'
import PageHeader from '../../components/common/PageHeader'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import { useAppData } from '../../context/AppDataContext'
import { updatePlatformSettings } from '../../services/adminService'

export default function Settings() {
  const { data, setData, pushToast } = useAppData()
  const [form, setForm] = useState({ ...data.settings })
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    try {
      const next = await updatePlatformSettings(data, form)
      setData(next)
      pushToast('Platform settings saved', 'success')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader title="Platform Settings" subtitle="Configure platform preferences." />
      <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 card-shadow">
        <Input
          label="Platform name"
          value={form.platformName}
          onChange={(e) => setForm((c) => ({ ...c, platformName: e.target.value }))}
        />
        <Input
          label="Contact email"
          type="email"
          value={form.contactEmail}
          onChange={(e) => setForm((c) => ({ ...c, contactEmail: e.target.value }))}
        />
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={form.registrationOpen}
            onChange={(e) => setForm((c) => ({ ...c, registrationOpen: e.target.checked }))}
          />
          Registration availability
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={form.teacherApprovalRequired}
            onChange={(e) =>
              setForm((c) => ({ ...c, teacherApprovalRequired: e.target.checked }))
            }
          />
          Teacher approval required
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={form.notifyAdmins}
            onChange={(e) => setForm((c) => ({ ...c, notifyAdmins: e.target.checked }))}
          />
          Notify administrators of key platform events
        </label>
        <Button type="submit" loading={loading}>
          Save settings
        </Button>
      </form>
    </div>
  )
}
