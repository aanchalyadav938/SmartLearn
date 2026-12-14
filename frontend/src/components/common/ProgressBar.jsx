import { classNames } from '../../utils/format'

export default function ProgressBar({ value = 0, className = '', showLabel = true }) {
  const safe = Math.max(0, Math.min(100, Number(value) || 0))
  return (
    <div className={classNames('space-y-1', className)}>
      {showLabel && (
        <div className="flex justify-between text-xs text-slate-500">
          <span>Progress</span>
          <span>{safe}%</span>
        </div>
      )}
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-brand-600 transition-all"
          style={{ width: `${safe}%` }}
        />
      </div>
    </div>
  )
}
