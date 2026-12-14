import { classNames, initials } from '../../utils/format'

const sizes = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-lg',
  xl: 'h-20 w-20 text-2xl',
}

export default function Avatar({ name = 'User', size = 'md', className = '' }) {
  return (
    <div
      className={classNames(
        'inline-flex items-center justify-center rounded-full bg-brand-600 font-semibold text-white',
        sizes[size],
        className
      )}
      aria-hidden="true"
    >
      {initials(name)}
    </div>
  )
}
