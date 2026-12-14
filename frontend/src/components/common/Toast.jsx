import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react'
import { classNames } from '../../utils/format'

const icons = {
  success: CheckCircle2,
  error: AlertTriangle,
  info: Info,
}

const tones = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  error: 'border-red-200 bg-red-50 text-red-800',
  info: 'border-sky-200 bg-sky-50 text-sky-800',
}

export default function ToastViewport({ toasts = [], onDismiss }) {
  if (!toasts.length) return null

  return (
    <div className="fixed right-4 top-4 z-[60] flex w-full max-w-sm flex-col gap-2">
      {toasts.map((toast) => {
        const Icon = icons[toast.type] || Info
        return (
          <div
            key={toast.id}
            className={classNames(
              'flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg',
              tones[toast.type] || tones.info
            )}
          >
            <Icon className="mt-0.5 h-4 w-4 shrink-0" />
            <div className="flex-1 text-sm font-medium">{toast.message}</div>
            <button type="button" onClick={() => onDismiss(toast.id)} aria-label="Dismiss">
              <X className="h-4 w-4" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
