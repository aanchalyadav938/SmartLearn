import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import { enrollInCourse } from '../../services/studentService'
import PageHeader from '../../components/common/PageHeader'
import SearchBar from '../../components/common/SearchBar'
import Select from '../../components/common/Select'
import Button from '../../components/common/Button'
import EmptyState from '../../components/common/EmptyState'
import CourseCard from '../../components/courses/CourseCard'
import { CATEGORIES, DIFFICULTIES, ROUTES } from '../../constants'

export default function ExploreCourses() {
  const { user } = useAuth()
  const { data, setData, pushToast } = useAppData()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [difficulty, setDifficulty] = useState('all')
  const [sortBy, setSortBy] = useState('popular')
  const [enrollingId, setEnrollingId] = useState(null)

  const enrolledCourseIds = useMemo(
    () =>
      new Set(
        data.enrollments
          .filter((e) => e.studentId === user?.userId)
          .map((e) => e.courseId)
      ),
    [data.enrollments, user?.userId]
  )

  const filtered = useMemo(() => {
    let list = data.courses.filter((course) => course.status === 'published')

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (course) =>
          course.title.toLowerCase().includes(q) ||
          course.description.toLowerCase().includes(q) ||
          course.teacherName.toLowerCase().includes(q) ||
          course.category.toLowerCase().includes(q)
      )
    }

    if (category !== 'all') list = list.filter((c) => c.category === category)
    if (difficulty !== 'all') list = list.filter((c) => c.difficulty === difficulty)

    list = [...list].sort((a, b) => {
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0)
      if (sortBy === 'newest') return String(b.createdAt).localeCompare(String(a.createdAt))
      if (sortBy === 'title') return a.title.localeCompare(b.title)
      return (b.enrollments || 0) - (a.enrollments || 0)
    })

    return list
  }, [data.courses, search, category, difficulty, sortBy])

  async function handleEnroll(courseId) {
    if (!user?.userId) return
    setEnrollingId(courseId)
    try {
      const next = await enrollInCourse(data, { studentId: user.userId, courseId })
      setData(next)
      pushToast('Successfully enrolled in course', 'success')
    } catch {
      pushToast('Unable to enroll right now', 'error')
    } finally {
      setEnrollingId(null)
    }
  }

  return (
    <div>
      <PageHeader
        title="Explore Courses"
        subtitle="Browse the catalog and enroll in courses that match your goals."
      />

      <div className="card-shadow mb-6 rounded-2xl border border-slate-100 bg-white p-4">
        <div className="grid gap-3 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search courses..."
            />
          </div>
          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={[{ value: 'all', label: 'All categories' }, ...CATEGORIES.map((c) => ({ value: c, label: c }))]}
          />
          <Select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            options={[
              { value: 'all', label: 'All levels' },
              ...DIFFICULTIES.map((d) => ({ value: d, label: d })),
            ]}
          />
          <Select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            options={[
              { value: 'popular', label: 'Most popular' },
              { value: 'rating', label: 'Highest rated' },
              { value: 'newest', label: 'Newest' },
              { value: 'title', label: 'Title A–Z' },
            ]}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Compass}
          title="No courses found"
          description="Try adjusting your search or filters to discover more courses."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setSearch('')
                setCategory('all')
                setDifficulty('all')
              }}
            >
              Clear filters
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((course) => {
            const enrolled = enrolledCourseIds.has(course.id)
            return (
              <CourseCard
                key={course.id}
                course={course}
                to={`/student/courses/${course.id}`}
                primaryAction={
                  enrolled ? (
                    <Link to={`/student/learn/${course.id}`}>
                      <Button variant="soft">Continue</Button>
                    </Link>
                  ) : (
                    <Button
                      loading={enrollingId === course.id}
                      onClick={() => handleEnroll(course.id)}
                    >
                      Enroll
                    </Button>
                  )
                }
                secondaryAction={
                  <Link to={`/student/courses/${course.id}`}>
                    <Button variant="secondary">Details</Button>
                  </Link>
                }
              />
            )
          })}
        </div>
      )}

      <p className="mt-6 text-center text-sm text-slate-500">
        Looking for your enrolled courses?{' '}
        <Link to={ROUTES.STUDENT.MY_LEARNING} className="font-medium text-brand-700">
          Go to My Learning
        </Link>
      </p>
    </div>
  )
}
