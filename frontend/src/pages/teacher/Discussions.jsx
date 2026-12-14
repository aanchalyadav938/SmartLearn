import { useMemo, useState } from 'react'
import { MessagesSquare, Send } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Textarea from '../../components/common/Textarea'
import Badge from '../../components/common/Badge'
import EmptyState from '../../components/common/EmptyState'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { replyToDiscussion } from '../../services/teacherService'
import { formatDateTime } from '../../utils/format'

export default function Discussions() {
  const { user } = useAuth()
  const { data, setData, pushToast } = useAppData()
  const [selectedId, setSelectedId] = useState(null)
  const [reply, setReply] = useState('')
  const [saving, setSaving] = useState(false)

  const courseIds = useMemo(
    () =>
      new Set(
        (data.courses || [])
          .filter((course) => course.teacherId === user?.userId)
          .map((course) => course.id)
      ),
    [data.courses, user?.userId]
  )

  const discussions = useMemo(
    () =>
      (data.discussions || [])
        .filter((item) => courseIds.has(item.courseId))
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))),
    [data.discussions, courseIds]
  )

  const selected = discussions.find((item) => item.id === selectedId) || discussions[0] || null

  async function handleReply() {
    if (!selected) return
    if (!reply.trim()) {
      pushToast('Write a reply first', 'error')
      return
    }
    setSaving(true)
    try {
      const next = await replyToDiscussion(data, selected.id, {
        authorId: user.userId,
        authorName: user.displayName,
        authorRole: 'teacher',
        content: reply.trim(),
      })
      setData(next)
      setReply('')
      setSelectedId(selected.id)
      pushToast('Reply posted', 'success')
    } catch {
      pushToast('Could not post reply', 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Discussions"
        subtitle="Answer student questions on your courses."
      />

      {discussions.length === 0 ? (
        <EmptyState
          icon={MessagesSquare}
          title="No discussions yet"
          description="Questions from students in your courses will appear here."
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
          <div className="card-shadow rounded-2xl border border-slate-100 bg-white p-3">
            <ul className="space-y-2">
              {discussions.map((item) => {
                const active = selected?.id === item.id
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`w-full rounded-xl px-3 py-3 text-left transition ${
                        active ? 'bg-brand-50 text-brand-900' : 'hover:bg-slate-50'
                      }`}
                    >
                      <p className="line-clamp-2 text-sm font-medium">{item.title}</p>
                      <p className="mt-1 text-xs text-slate-500">{item.courseTitle}</p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="text-xs text-slate-400">{item.authorName}</span>
                        <Badge tone="slate">{item.replies?.length || 0} replies</Badge>
                      </div>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          {selected && (
            <div className="card-shadow rounded-2xl border border-slate-100 bg-white p-5">
              <div className="border-b border-slate-100 pb-4">
                <Badge tone="brand">{selected.courseTitle}</Badge>
                <h2 className="mt-3 text-xl font-semibold text-slate-900">{selected.title}</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Asked by {selected.authorName} · {formatDateTime(selected.createdAt)}
                </p>
              </div>

              <div className="mt-5 space-y-4">
                {(selected.replies || []).map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-xl border p-4 ${
                      item.authorRole === 'teacher'
                        ? 'border-brand-100 bg-brand-50/40'
                        : 'border-slate-100 bg-slate-50'
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-slate-900">
                        {item.authorName}
                        {item.authorRole === 'teacher' && (
                          <span className="ml-2 text-xs font-normal text-brand-700">Teacher</span>
                        )}
                      </p>
                      <span className="text-xs text-slate-400">{formatDateTime(item.createdAt)}</span>
                    </div>
                    <p className="text-sm leading-6 text-slate-700">{item.content}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3 border-t border-slate-100 pt-4">
                <Textarea
                  label="Your reply"
                  value={reply}
                  onChange={(event) => setReply(event.target.value)}
                  placeholder="Share a helpful response..."
                  rows={3}
                />
                <div className="flex justify-end">
                  <Button loading={saving} onClick={handleReply}>
                    <Send className="h-4 w-4" />
                    Post Reply
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
