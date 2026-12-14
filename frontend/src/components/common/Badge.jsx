import { classNames } from '../../utils/format'

const tones = {
  brand: 'bg-brand-50 text-brand-700',
  success: 'bg-emerald-50 text-emerald-700',
  warning: 'bg-amber-50 text-amber-700',
  danger: 'bg-red-50 text-red-700',
  slate: 'bg-slate-100 text-slate-700',
  info: 'bg-sky-50 text-sky-700',
}

export default function Badge({ children, tone = 'slate', className = '' }) {
  return (
    <span
      className={classNames(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  )
}
