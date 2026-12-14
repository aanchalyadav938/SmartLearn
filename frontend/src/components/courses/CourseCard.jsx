import { Link } from 'react-router-dom'
import { Clock3, BookOpen, Star } from 'lucide-react'
import CourseThumbnail from './CourseThumbnail'
import ProgressBar from '../common/ProgressBar'
import Badge from '../common/Badge'
import Button from '../common/Button'

export default function CourseCard({
  course,
  progress,
  showProgress = false,
  primaryAction,
  secondaryAction,
  to,
}) {
  return (
    <div className="card-shadow flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white">
      <CourseThumbnail course={course} className="h-36 w-full rounded-none" />
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex flex-wrap gap-2">
          <Badge tone="brand">{course.category}</Badge>
          <Badge>{course.difficulty}</Badge>
          {course.comingSoon && <Badge tone="warning">Coming Soon</Badge>}
        </div>
        <h3 className="text-base font-semibold text-slate-900">
          {to ? (
            <Link to={to} className="hover:text-brand-700">
              {course.title}
            </Link>
          ) : (
            course.title
          )}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-slate-500">{course.description}</p>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <BookOpen className="h-3.5 w-3.5" /> {course.lessonCount} lessons
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock3 className="h-3.5 w-3.5" /> {course.durationHours}h
          </span>
          {course.rating > 0 && (
            <span className="inline-flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {course.rating}
            </span>
          )}
        </div>
        <p className="mt-2 text-xs text-slate-500">Instructor: {course.teacherName}</p>
        {showProgress && (
          <div className="mt-3">
            <ProgressBar value={progress || 0} />
          </div>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          {primaryAction}
          {secondaryAction}
          {!primaryAction && !secondaryAction && to && (
            <Link to={to}>
              <Button>View Details</Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
