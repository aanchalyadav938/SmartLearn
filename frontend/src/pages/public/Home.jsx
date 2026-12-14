import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import Button from '../../components/common/Button'
import CourseCard from '../../components/courses/CourseCard'
import { useAppData } from '../../context/AppDataContext'
import { APP_NAME, CATEGORIES, COURSE_STATUS, ROUTES } from '../../constants'

const benefits = [
  {
    icon: BookOpen,
    title: 'Structured Courses',
    description: 'Browse curated learning paths with lessons, quizzes and measurable progress.',
  },
  {
    icon: Users,
    title: 'Role-Based Access',
    description: 'Dedicated experiences for students, teachers and platform administrators.',
  },
  {
    icon: Layers,
    title: 'Centralized Learning',
    description: 'Keep enrollments, assessments and course content organized in one place.',
  },
  {
    icon: ShieldCheck,
    title: 'Admin Oversight',
    description: 'Approve teachers, publish courses and monitor platform activity with clarity.',
  },
]

const steps = [
  {
    step: '01',
    title: 'Create your account',
    description: 'Register as a student or teacher and sign in to start learning.',
  },
  {
    step: '02',
    title: 'Explore the catalog',
    description: 'Filter published courses by category and difficulty to find the right fit.',
  },
  {
    step: '03',
    title: 'Learn and track progress',
    description: 'Complete lessons, take quizzes and follow your learning journey over time.',
  },
]

const categoryIcons = {
  'Web Development': 'WD',
  'Python Programming': 'PY',
  'Database Management': 'DB',
  'Data Science': 'DS',
  'Computer Science': 'CS',
  'Artificial Intelligence': 'AI',
  'Software Engineering': 'SE',
}

export default function Home() {
  const { data } = useAppData()
  const featured = (data.courses || [])
    .filter((course) => course.status === COURSE_STATUS.PUBLISHED && !course.comingSoon)
    .slice(0, 6)

  return (
    <div>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-slate-50 via-white to-brand-50">
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-indigo-100/60 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
              <Sparkles className="h-3.5 w-3.5" />
              {APP_NAME} Learning Platform
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Unlock Your Potential with Smart Learn
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Discover courses, learn at your own pace and build the skills you need for a smarter
              future.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={ROUTES.REGISTER}>
                <Button size="lg">
                  Get Started <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to={ROUTES.COURSES}>
                <Button size="lg" variant="secondary">
                  Browse Courses
                </Button>
              </Link>
              <Link to={ROUTES.LOGIN}>
                <Button size="lg" variant="ghost">
                  Sign In
                </Button>
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              <div>
                <p className="text-2xl font-bold text-slate-900">1</p>
                <p className="text-xs text-slate-500">Students</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">6</p>
                <p className="text-xs text-slate-500">Courses</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">1</p>
                <p className="text-xs text-slate-500">Teachers</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="card-shadow rounded-3xl border border-slate-100 bg-white p-6 sm:p-8">
              <div className="rounded-2xl bg-gradient-to-br from-brand-700 to-brand-900 p-6 text-white">
                <p className="text-sm text-brand-100">Featured learning path</p>
                <h2 className="mt-2 text-2xl font-bold">Build career-ready skills</h2>
                <p className="mt-3 text-sm leading-6 text-brand-100">
                  From Python fundamentals to web development and data science, Smart Learn keeps
                  content organized and progress visible.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-white/10 px-3 py-3">Lessons & quizzes</div>
                  <div className="rounded-xl bg-white/10 px-3 py-3">Teacher portals</div>
                  <div className="rounded-xl bg-white/10 px-3 py-3">Admin controls</div>
                  <div className="rounded-xl bg-white/10 px-3 py-3">Progress tracking</div>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
                <GraduationCap className="h-5 w-5 text-brand-600" />
                <p className="text-sm text-slate-600">
                  A modern LMS experience for students, teachers and administrators.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Featured Courses</h2>
            <p className="mt-1 text-sm text-slate-500">
              Published courses ready for learners to explore.
            </p>
          </div>
          <Link to={ROUTES.COURSES}>
            <Button variant="soft">
              View all courses <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((course) => (
            <CourseCard key={course.id} course={course} to={`/courses/${course.id}`} />
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-bold text-slate-900">Popular Categories</h2>
            <p className="mt-1 text-sm text-slate-500">
              Explore focused learning areas across core computing disciplines.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((category) => (
              <Link
                key={category}
                to={`${ROUTES.COURSES}?category=${encodeURIComponent(category)}`}
                className="card-shadow group rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:border-brand-200 hover:bg-white"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-sm font-bold text-white">
                  {categoryIcons[category] || 'SL'}
                </div>
                <h3 className="font-semibold text-slate-900 group-hover:text-brand-700">
                  {category}
                </h3>
                <p className="mt-1 text-sm text-slate-500">Browse courses in this category</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-bold text-slate-900">Why Smart Learn</h2>
          <p className="mt-1 text-sm text-slate-500">
            A professional learning platform experience with clear roles and workflows.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="card-shadow rounded-2xl border border-slate-100 bg-white p-5"
            >
              <div className="mb-4 inline-flex rounded-xl bg-brand-50 p-2.5 text-brand-700">
                <benefit.icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-slate-900">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div className="card-shadow rounded-3xl border border-slate-100 bg-white p-8">
            <div className="mb-4 inline-flex rounded-xl bg-sky-50 p-2.5 text-sky-700">
              <GraduationCap className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">For Students</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Enroll in courses, complete lessons, attempt quizzes and monitor learning progress
              from a dedicated student dashboard.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-slate-600">
              {['Course catalog and enrollment', 'Lesson tracking', 'Quizzes and certificates'].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    {item}
                  </li>
                )
              )}
            </ul>
            <Link to={ROUTES.LOGIN} className="mt-6 inline-block">
              <Button>Student Login</Button>
            </Link>
          </div>
          <div className="card-shadow rounded-3xl border border-slate-100 bg-white p-8">
            <div className="mb-4 inline-flex rounded-xl bg-violet-50 p-2.5 text-violet-700">
              <Users className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">For Teachers</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Create and manage courses, publish lessons, design quizzes and engage learners with
              announcements and discussions.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-slate-600">
              {['Course authoring', 'Quiz management', 'Student insights'].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to={ROUTES.LOGIN} className="mt-6 inline-block">
              <Button variant="secondary">Teacher Login</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-bold text-slate-900">How it works</h2>
          <p className="mt-1 text-sm text-slate-500">
            Three simple steps to start learning with Smart Learn.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <p className="text-sm font-bold text-brand-600">{item.step}</p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-gradient-to-br from-brand-700 to-brand-900">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">Ready to start learning?</h2>
            <p className="mt-2 max-w-xl text-sm text-brand-100">
              Sign in to your account or explore the public course catalog.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to={ROUTES.REGISTER}>
              <Button size="lg" className="bg-white text-brand-700 hover:bg-brand-50">
                Create Account
              </Button>
            </Link>
            <Link to={ROUTES.COURSES}>
              <Button size="lg" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/15">
                Explore Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
