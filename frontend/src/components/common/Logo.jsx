import { Link } from 'react-router-dom'
import { APP_NAME } from '../../constants'

export default function Logo({ to = '/', light = false, compact = false }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2.5">
      <span
        className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${
          light ? 'bg-white/15 text-white' : 'bg-brand-700 text-white'
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 19V7l8-4 8 4v12l-8 4-8-4z" />
          <path d="M12 3v18M4 7l8 4 8-4" />
        </svg>
      </span>
      {!compact && (
        <span>
          <span className={`block text-base font-bold ${light ? 'text-white' : 'text-slate-900'}`}>
            {APP_NAME}
          </span>
          <span className={`block text-[11px] ${light ? 'text-slate-300' : 'text-slate-500'}`}>
            Learn. Grow. Achieve.
          </span>
        </span>
      )}
    </Link>
  )
}
