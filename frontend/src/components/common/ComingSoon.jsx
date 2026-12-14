import Badge from './Badge'
import { Sparkles } from 'lucide-react'

export default function ComingSoon({
  title,
  description,
  benefits = [],
  icon: Icon = Sparkles,
}) {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="card-shadow overflow-hidden rounded-3xl border border-slate-100 bg-white">
        <div className="bg-gradient-to-br from-brand-700 to-brand-900 px-8 py-10 text-white">
          <Badge tone="warning" className="mb-4 bg-amber-400/20 text-amber-100">
            Coming Soon
          </Badge>
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-white/10 p-3">
              <Icon className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">{title}</h1>
              <p className="mt-2 max-w-2xl text-brand-100">{description}</p>
            </div>
          </div>
        </div>
        <div className="px-8 py-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Expected benefits
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-700"
              >
                {benefit}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-slate-500">
            This feature is planned for a later release.
          </p>
        </div>
      </div>
    </div>
  )
}
