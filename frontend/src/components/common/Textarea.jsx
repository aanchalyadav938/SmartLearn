import { classNames } from '../../utils/format'

export default function Textarea({ label, error, hint, className = '', id, ...props }) {
  const areaId = id || props.name
  return (
    <label className="block space-y-1.5" htmlFor={areaId}>
      {label && <span className="text-sm font-medium text-slate-700">{label}</span>}
      <textarea
        id={areaId}
        className={classNames(
          'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20',
          error ? 'border-red-400' : 'border-slate-200',
          className
        )}
        rows={4}
        {...props}
      />
      {error ? (
        <span className="text-xs text-red-600">{error}</span>
      ) : hint ? (
        <span className="text-xs text-slate-500">{hint}</span>
      ) : null}
    </label>
  )
}
