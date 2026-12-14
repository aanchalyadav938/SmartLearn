const icons = {
  python: 'Py',
  web: 'Web',
  database: 'DB',
  javascript: 'JS',
  datascience: 'DS',
  ml: 'ML',
  'python-adv': 'Py+',
  fullstack: 'FS',
  dsa: 'DSA',
  se: 'SE',
  custom: 'SL',
}

export default function CourseThumbnail({ course, className = '' }) {
  const label = icons[course.thumbnail] || course.title?.slice(0, 2)?.toUpperCase() || 'SL'
  return (
    <div
      className={`flex items-center justify-center rounded-2xl text-white ${className}`}
      style={{ background: `linear-gradient(145deg, ${course.thumbnailColor || '#4F46E5'}, #0f172a)` }}
    >
      <div className="text-center">
        <div className="text-2xl font-bold tracking-wide">{label}</div>
        <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/70">Smart Learn</div>
      </div>
    </div>
  )
}
