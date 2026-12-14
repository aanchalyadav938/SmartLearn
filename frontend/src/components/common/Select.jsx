import { classNames } from '../../utils/format'

export default function Select({
  label,
  error,
  options = [],
  className = '',
  id,
  placeholder,
  ...props
}) {
  const selectId = id || props.name
  return (
    <label className="block space-y-1.5" htmlFor={selectId}>
      {label && <span className="text-sm font-medium text-slate-700">{label}</span>}
      <select
        id={selectId}
        className={classNames(
          'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20',
          error ? 'border-red-400' : 'border-slate-200',
          className
        )}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) =>
          typeof option === 'string' ? (
            <option key={option} value={option}>
              {option}
            </option>
          ) : (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          )
        )}
      </select>
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  )
}
