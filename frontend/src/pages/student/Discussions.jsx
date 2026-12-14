import { useMemo, useState } from 'react'
import { MessagesSquare, Send } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { createDiscussion, replyToDiscussion } from '../../services/teacherService'
import PageHeader from '../../components/common/PageHeader'
import SearchBar from '../../components/common/SearchBar'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Textarea from '../../components/common/Textarea'
import Select from '../../components/common/Select'
import Badge from '../../components/common/Badge'
import Avatar from '../../components/common/Avatar'
import EmptyState from '../../components/common/EmptyState'
import Modal from '../../components/common/Modal'
import { formatDateTime } from '../../utils/format'

export default function Discussions() {
  const { user } = useAuth()
  const { data, setData, pushToast } = useAppData()
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [replyText, setReplyText] = useState('')
  const [postOpen, setPostOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    courseId: '',
    title: '',
    content: '',
  })

  const enrolledCourses = useMemo(() => {
    const ids = new Set(
      data.enrollments
        .filter((e) => e.studentId === user?.userId)
        .map((e) => e.courseId)
    )
    return data.courses.filter((course) => ids.has(course.id))
  }, [data.enrollments, data.courses, user?.userId])

  const discussions = useMemo(() => {
    const enrolledIds = new Set(enrolledCourses.map((c) => c.id))
    return data.discussions
      .filter((item) => enrolledIds.has(item.courseId) || item.authorId === user?.userId)
      .filter((item) => {
        if (!search.trim()) return true
        const q = search.toLowerCase()
        return (
          item.title.toLowerCase().includes(q) ||
          item.courseTitle.toLowerCase().includes(q) ||
          item.authorName.toLowerCase().includes(q)
        )
      })
      .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
  }, [data.discussions, enrolledCourses, search, user?.userId])

  const selected = discussions.find((item) => item.id === selectedId) || discussions[0] || null

  async function handlePostQuestion(event) {
    event.preventDefault()
    if (!form.courseId || !form.title.trim()) {
      pushToast('Course and question title are required', 'info')
      return
    }
    const course = data.courses.find((c) => c.id === form.courseId)
    setSaving(true)
    try {
      const next = await createDiscussion(data, {
        courseId: form.courseId,
        courseTitle: course?.title || 'Course',
        title: form.title.trim(),
        content: form.content.trim(),
        authorId: user.userId,
        authorName: user.displayName,
        authorRole: 'student',
      })
      setData(next)
      setPostOpen(false)
      setForm({ courseId: '', title: '', content: '' })
      pushToast('Question posted', 'success')
    } catch {
      pushToast('Unable to post question', 'error')
    } finally {
      setSaving(false)
    }
  }

  async function handleReply(event) {
    event.preventDefault()
    if (!selected || !replyText.trim()) return
    setSaving(true)
    try {
      const next = await replyToDiscussion(data, selected.id, {
        authorId: user.userId,
        authorName: user.displayName,
        authorRole: 'student',
        content: replyText.trim(),
      })
      setData(next)
      setReplyText('')
      pushToast('Reply added', 'success')
    } catch {
      pushToast('Unable to add reply', 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <PageHeader
        title="Discussions"
        subtitle="Ask questions and collaborate with classmates and instructors."
        actions={<Button onClick={() => setPostOpen(true)}>Post Question</Button>}
      />

      <div className="mb-4">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search discussions..."
        />
      </div>

      {discussions.length === 0 ? (
        <EmptyState
          icon={MessagesSquare}
          title="No discussions yet"
          description="Be the first to ask a question in one of your courses."
          action={<Button onClick={() => setPostOpen(true)}>Post Question</Button>}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <aside className="card-shadow space-y-2 rounded-2xl border border-slate-100 bg-white p-3">
            {discussions.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`w-full rounded-xl px-3 py-3 text-left transition ${
                  selected?.id === item.id
                    ? 'bg-brand-50 text-brand-900'
                    : 'hover:bg-slate-50'
                }`}
              >
                <p className="line-clamp-2 text-sm font-semibold">{item.title}</p>
                <p className="mt-1 text-xs text-slate-500">{item.courseTitle}</p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-400">{item.authorName}</span>
                  <Badge>{item.replies?.length || 0} replies</Badge>
                </div>
              </button>
            ))}
          </aside>

          {selected && (
            <section className="card-shadow rounded-2xl border border-slate-100 bg-white p-5">
              <div className="border-b border-slate-100 pb-4">
                <Badge tone="brand" className="mb-2">
                  {selected.courseTitle}
                </Badge>
                <h2 className="text-xl font-semibold text-slate-900">{selected.title}</h2>
                {selected.content && (
                  <p className="mt-2 text-sm text-slate-600">{selected.content}</p>
                )}
                <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                  <Avatar name={selected.authorName} size="sm" />
                  <span>
                    {selected.authorName} · {formatDateTime(selected.createdAt)}
                  </span>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Replies
                </h3>
                {(selected.replies || []).length === 0 ? (
                  <p className="text-sm text-slate-500">No replies yet. Start the conversation.</p>
                ) : (
                  selected.replies.map((reply) => (
                    <div
                      key={reply.id}
                      className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                    >
                      <div className="mb-2 flex items-center gap-2">
                        <Avatar name={reply.authorName} size="sm" />
                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            {reply.authorName}
                          </p>
                          <p className="text-xs text-slate-500">
                            {reply.authorRole} · {formatDateTime(reply.createdAt)}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm text-slate-700">{reply.content}</p>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleReply} className="mt-6 space-y-3">
                <Textarea
                  label="Your reply"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Share your thoughts or ask a follow-up..."
                />
                <Button type="submit" loading={saving} disabled={!replyText.trim()}>
                  <Send className="h-4 w-4" /> Reply
                </Button>
              </form>
            </section>
          )}
        </div>
      )}

      <Modal
        open={postOpen}
        onClose={() => setPostOpen(false)}
        title="Post a Question"
        footer={
          <>
            <Button variant="secondary" onClick={() => setPostOpen(false)}>
              Cancel
            </Button>
            <Button loading={saving} onClick={handlePostQuestion}>
              Post
            </Button>
          </>
        }
      >
        <form className="space-y-3" onSubmit={handlePostQuestion}>
          <Select
            label="Course"
            value={form.courseId}
            onChange={(e) => setForm((current) => ({ ...current, courseId: e.target.value }))}
            placeholder="Select a course"
            options={enrolledCourses.map((course) => ({
              value: course.id,
              label: course.title,
            }))}
          />
          <Input
            label="Question title"
            value={form.title}
            onChange={(e) => setForm((current) => ({ ...current, title: e.target.value }))}
            placeholder="What do you need help with?"
          />
          <Textarea
            label="Details (optional)"
            value={form.content}
            onChange={(e) => setForm((current) => ({ ...current, content: e.target.value }))}
            placeholder="Add context so others can help faster."
          />
        </form>
      </Modal>
    </div>
  )
}
