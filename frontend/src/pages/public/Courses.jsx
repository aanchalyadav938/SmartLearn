import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import SearchBar from '../../components/common/SearchBar'
import Select from '../../components/common/Select'
import CourseCard from '../../components/courses/CourseCard'
import Button from '../../components/common/Button'
import { useAppData } from '../../context/AppDataContext'
import { CATEGORIES, DIFFICULTIES, ROUTES } from '../../constants'

export default function Courses() {
  const { data } = useAppData()
  const [params] = useSearchParams()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState(params.get('category') || '')
  const [difficulty, setDifficulty] = useState('')
  const [sort, setSort] = useState('popular')

  const courses = useMemo(() => {
    let list = data.courses.filter((course) => course.status === 'published')
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (course) =>
          course.title.toLowerCase().includes(q) ||
          course.description.toLowerCase().includes(q) ||
          course.teacherName.toLowerCase().includes(q)
      )
    }
    if (category) list = list.filter((course) => course.category === category)
    if (difficulty) list = list.filter((course) => course.difficulty === difficulty)
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    else if (sort === 'newest') list = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    else list = [...list].sort((a, b) => b.enrollments - a.enrollments)
    return list
  }, [data.courses, search, category, difficulty, sort])

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHeader
        title="Explore courses"
        subtitle="Browse the Smart Learn catalog. Enrollment requires student login."
      />
      <div className="mb-6 grid gap-3 md:grid-cols-4">
        <SearchBar value={search} onChange={setSearch} placeholder="Search courses..." />
        <Select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          options={[{ value: '', label: 'All categories' }, ...CATEGORIES.map((item) => ({ value: item, label: item }))]}
        />
        <Select
          value={difficulty}
          onChange={(event) => setDifficulty(event.target.value)}
          options={[{ value: '', label: 'All levels' }, ...DIFFICULTIES.map((item) => ({ value: item, label: item }))]}
        />
        <Select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          options={[
            { value: 'popular', label: 'Most popular' },
            { value: 'rating', label: 'Highest rated' },
            { value: 'newest', label: 'Newest' },
          ]}
        />
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            to={`/courses/${course.id}`}
            secondaryAction={
              <Link to={ROUTES.LOGIN}>
                <Button size="sm" variant="soft">
                  Login to Enroll
                </Button>
              </Link>
            }
          />
        ))}
      </div>
    </div>
  )
}
