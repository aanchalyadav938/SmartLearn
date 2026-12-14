import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Select from '../../components/common/Select'
import Textarea from '../../components/common/Textarea'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { createCourse, updateCourse } from '../../services/courseService'
import { CATEGORIES, DIFFICULTIES, ROUTES, COURSE_STATUS } from '../../constants'

const emptyForm = {
  title: '',
  description: '',
  category: '',
  difficulty: 'Beginner',
  durationHours: 10,
  objectivesText: '',
  prerequisitesText: '',
}

function linesToList(value) {
  return String(value || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}

export default function CourseForm() {
  const { courseId } = useParams()
  const isEdit = Boolean(courseId)
  const navigate = useNavigate()
  const { user } = useAuth()
  const { data, setData, pushToast } = useAppData()
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState({})

  const existing = useMemo(
    () => (data.courses || []).find((course) => course.id === courseId) || null,
    [data.courses, courseId]
  )

  const categoryOptions = useMemo(() => {
    const fromData = (data.categories || []).map((item) => item.name)
    return [...new Set([...(fromData.length ? fromData : CATEGORIES), ...CATEGORIES])]
  }, [data.categories])

  useEffect(() => {
    if (!isEdit) {
      setForm({ ...emptyForm, category: categoryOptions[0] || '' })
      return
    }
    if (existing) {
      setForm({
        title: existing.title || '',
        description: existing.description || '',
        category: existing.category || categoryOptions[0] || '',
        difficulty: existing.difficulty || 'Beginner',
        durationHours: existing.durationHours || 10,
        objectivesText: (existing.objectives || []).join('\n'),
        prerequisitesText: (existing.prerequisites || []).join('\n'),
      })
    }
  }, [isEdit, existing, categoryOptions])

  function updateField(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function validate() {
    const next = {}
    if (!form.title.trim()) next.title = 'Title is required'
    if (!form.description.trim()) next.description = 'Description is required'
    if (!form.category) next.category = 'Category is required'
    if (!form.durationHours || Number(form.durationHours) <= 0) next.durationHours = 'Enter a valid duration'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function persist(status) {
    if (!validate()) return
    setSaving(true)
    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        difficulty: form.difficulty,
        durationHours: Number(form.durationHours),
        objectives: linesToList(form.objectivesText),
        prerequisites: linesToList(form.prerequisitesText),
        status,
        teacherId: user.userId,
        teacherName: user.displayName,
      }

      if (isEdit) {
        const next = await updateCourse(data, courseId, payload)
        setData(next)
        pushToast(status === COURSE_STATUS.PUBLISHED ? 'Course published' : 'Draft saved', 'success')
      } else {
        const next = await createCourse(data, payload)
        setData(next)
        pushToast(
          status === COURSE_STATUS.PUBLISHED ? 'Course created and published' : 'Course draft created',
          'success'
        )
      }
      navigate(ROUTES.TEACHER.COURSES)
    } catch {
      pushToast('Could not save course', 'error')
    } finally {
      setSaving(false)
    }
  }

  if (isEdit && !existing) {
    return (
      <div className="card-shadow rounded-2xl border border-slate-100 bg-white p-8 text-center">
        <h2 className="text-lg font-semibold text-slate-900">Course not found</h2>
        <p className="mt-2 text-sm text-slate-500">This course may have been removed.</p>
        <Button className="mt-4" onClick={() => navigate(ROUTES.TEACHER.COURSES)}>
          Back to courses
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={isEdit ? 'Edit Course' : 'Create Course'}
        subtitle={
          isEdit
            ? 'Update course details and publish when ready.'
            : 'Add a new course to your teaching catalog.'
        }
      />

      <div className="card-shadow rounded-2xl border border-slate-100 bg-white p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <Input
              label="Title"
              name="title"
              value={form.title}
              onChange={(event) => updateField('title', event.target.value)}
              error={errors.title}
              placeholder="e.g. Python Programming Fundamentals"
            />
          </div>
          <div className="md:col-span-2">
            <Textarea
              label="Description"
              name="description"
              value={form.description}
              onChange={(event) => updateField('description', event.target.value)}
              error={errors.description}
              placeholder="What will students learn?"
              rows={5}
            />
          </div>
          <Select
            label="Category"
            name="category"
            value={form.category}
            onChange={(event) => updateField('category', event.target.value)}
            options={categoryOptions}
            error={errors.category}
          />
          <Select
            label="Difficulty"
            name="difficulty"
            value={form.difficulty}
            onChange={(event) => updateField('difficulty', event.target.value)}
            options={DIFFICULTIES}
          />
          <Input
            label="Duration (hours)"
            name="durationHours"
            type="number"
            min="1"
            value={form.durationHours}
            onChange={(event) => updateField('durationHours', event.target.value)}
            error={errors.durationHours}
          />
          <div className="md:col-span-2">
            <Textarea
              label="Learning objectives"
              name="objectives"
              value={form.objectivesText}
              onChange={(event) => updateField('objectivesText', event.target.value)}
              placeholder="One objective per line"
              rows={4}
            />
          </div>
          <div className="md:col-span-2">
            <Textarea
              label="Prerequisites"
              name="prerequisites"
              value={form.prerequisitesText}
              onChange={(event) => updateField('prerequisitesText', event.target.value)}
              placeholder="One prerequisite per line"
              rows={3}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <Button variant="secondary" onClick={() => navigate(ROUTES.TEACHER.COURSES)} disabled={saving}>
            Cancel
          </Button>
          <Button variant="secondary" loading={saving} onClick={() => persist(COURSE_STATUS.DRAFT)}>
            Save Draft
          </Button>
          <Button loading={saving} onClick={() => persist(COURSE_STATUS.PUBLISHED)}>
            Publish
          </Button>
        </div>
      </div>
    </div>
  )
}
