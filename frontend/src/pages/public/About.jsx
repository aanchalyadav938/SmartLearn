import { Link } from 'react-router-dom'
import Button from '../../components/common/Button'
import { ROUTES } from '../../constants'

export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">About</p>
      <h1 className="mt-3 text-4xl font-bold text-slate-900">Smart Learn</h1>
      <p className="mt-2 text-lg text-slate-500">Learn. Grow. Achieve.</p>
      <div className="mt-8 space-y-4 text-slate-600">
        <p>
          Smart Learn is a centralized Learning Management System designed for students, teachers
          and administrators. It brings course discovery, lesson delivery, quizzes, progress
          tracking and platform management into one learning product.
        </p>
        <p>
          Students can enroll in courses, complete lessons and track progress. Teachers can create
          courses, manage lessons and quizzes, and support learners through discussions and
          announcements. Administrators oversee users, courses and platform settings.
        </p>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to={ROUTES.COURSES}>
          <Button>Browse courses</Button>
        </Link>
        <Link to={ROUTES.LOGIN}>
          <Button variant="secondary">Login</Button>
        </Link>
      </div>
    </div>
  )
}
