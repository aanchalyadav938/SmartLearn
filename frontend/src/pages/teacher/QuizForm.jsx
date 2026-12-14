import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Trash2 } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Select from '../../components/common/Select'
import Textarea from '../../components/common/Textarea'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { saveQuiz } from '../../services/quizService'
import { ROUTES } from '../../constants'
import { generateId } from '../../utils/storage'

function blankQuestion() {
  return {
    id: generateId('Q'),
    text: '',
    options: ['', '', '', ''],
    correctIndex: 0,
  }
}

export default function QuizForm() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { data, setData, pushToast } = useAppData()
  const [saving, setSaving] = useState(false)

  const teacherCourses = useMemo(
    () => (data.courses || []).filter((course) => course.teacherId === user?.userId),
    [data.courses, user?.userId]
  )

  const [form, setForm] = useState({
    title: '',
    courseId: '',
    durationMinutes: 20,
    passingScore: 60,
    dueDate: '',
    questions: [blankQuestion()],
  })

  useEffect(() => {
    if (!form.courseId && teacherCourses[0]?.id) {
      setForm((current) => ({ ...current, courseId: teacherCourses[0].id }))
    }
  }, [teacherCourses, form.courseId])

  function updateQuestion(index, patch) {
    setForm((current) => ({
      ...current,
      questions: current.questions.map((question, i) =>
        i === index ? { ...question, ...patch } : question
      ),
    }))
  }

  function updateOption(questionIndex, optionIndex, value) {
    setForm((current) => ({
      ...current,
      questions: current.questions.map((question, i) => {
        if (i !== questionIndex) return question
        const options = [...question.options]
        options[optionIndex] = value
        return { ...question, options }
      }),
    }))
  }

  function addQuestion() {
    setForm((current) => ({
      ...current,
      questions: [...current.questions, blankQuestion()],
    }))
  }

  function removeQuestion(index) {
    setForm((current) => ({
      ...current,
      questions: current.questions.filter((_, i) => i !== index),
    }))
  }

  async function handleSave() {
    if (!form.title.trim()) {
      pushToast('Quiz title is required', 'error')
      return
    }
    if (!form.courseId) {
      pushToast('Select a course', 'error')
      return
    }
    if (form.questions.length === 0) {
      pushToast('Add at least one question', 'error')
      return
    }
    const invalid = form.questions.some(
      (question) =>
        !question.text.trim() || question.options.some((option) => !String(option).trim())
    )
    if (invalid) {
      pushToast('Complete all question texts and options', 'error')
      return
    }

    const course = teacherCourses.find((item) => item.id === form.courseId)
    setSaving(true)
    try {
      const quiz = {
        title: form.title.trim(),
        courseId: form.courseId,
        courseTitle: course?.title || '',
        durationMinutes: Number(form.durationMinutes) || 20,
        passingScore: Number(form.passingScore) || 60,
        dueDate: form.dueDate || null,
        status: 'available',
        teacherId: user.userId,
        questions: form.questions.map((question, index) => ({
          id: question.id || `Q${index + 1}`,
          text: question.text.trim(),
          options: question.options.map((option) => String(option).trim()),
          correctIndex: Number(question.correctIndex) || 0,
        })),
      }
      const next = await saveQuiz(data, quiz)
      setData(next)
      pushToast('Quiz saved', 'success')
      navigate(ROUTES.TEACHER.QUIZZES)
    } catch {
      pushToast('Could not save quiz', 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Quiz"
        subtitle="Build a multiple-choice assessment for one of your courses."
      />

      <div className="card-shadow space-y-4 rounded-2xl border border-slate-100 bg-white p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <Input
              label="Quiz title"
              value={form.title}
              onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
              placeholder="e.g. Python Basics Assessment"
            />
          </div>
          <Select
            label="Course"
            value={form.courseId}
            onChange={(event) => setForm((current) => ({ ...current, courseId: event.target.value }))}
            options={teacherCourses.map((course) => ({ value: course.id, label: course.title }))}
            placeholder="Select course"
          />
          <Input
            label="Due date"
            type="date"
            value={form.dueDate}
            onChange={(event) => setForm((current) => ({ ...current, dueDate: event.target.value }))}
          />
          <Input
            label="Duration (minutes)"
            type="number"
            min="5"
            value={form.durationMinutes}
            onChange={(event) =>
              setForm((current) => ({ ...current, durationMinutes: event.target.value }))
            }
          />
          <Input
            label="Passing score (%)"
            type="number"
            min="1"
            max="100"
            value={form.passingScore}
            onChange={(event) =>
              setForm((current) => ({ ...current, passingScore: event.target.value }))
            }
          />
        </div>
      </div>

      <div className="space-y-4">
        {form.questions.map((question, index) => (
          <div
            key={question.id}
            className="card-shadow rounded-2xl border border-slate-100 bg-white p-5"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="font-semibold text-slate-900">Question {index + 1}</h3>
              {form.questions.length > 1 && (
                <Button size="sm" variant="ghost" onClick={() => removeQuestion(index)}>
                  <Trash2 className="h-4 w-4 text-red-600" />
                </Button>
              )}
            </div>
            <div className="space-y-3">
              <Textarea
                label="Question text"
                value={question.text}
                onChange={(event) => updateQuestion(index, { text: event.target.value })}
                rows={2}
              />
              <div className="grid gap-3 md:grid-cols-2">
                {question.options.map((option, optionIndex) => (
                  <Input
                    key={`${question.id}-opt-${optionIndex}`}
                    label={`Option ${optionIndex + 1}`}
                    value={option}
                    onChange={(event) => updateOption(index, optionIndex, event.target.value)}
                  />
                ))}
              </div>
              <Select
                label="Correct answer"
                value={String(question.correctIndex)}
                onChange={(event) =>
                  updateQuestion(index, { correctIndex: Number(event.target.value) })
                }
                options={question.options.map((_, optionIndex) => ({
                  value: String(optionIndex),
                  label: `Option ${optionIndex + 1}`,
                }))}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap justify-between gap-3">
        <Button variant="secondary" onClick={addQuestion}>
          <Plus className="h-4 w-4" />
          Add Question
        </Button>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => navigate(ROUTES.TEACHER.QUIZZES)}>
            Cancel
          </Button>
          <Button loading={saving} onClick={handleSave}>
            Save Quiz
          </Button>
        </div>
      </div>
    </div>
  )
}
