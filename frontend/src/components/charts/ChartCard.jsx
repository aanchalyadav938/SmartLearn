export default function ChartCard({ title, subtitle, children, action }) {
  return (
    <div className="card-shadow rounded-2xl border border-slate-100 bg-white p-5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900">{title}</h3>
          {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
        </div>
        {action}
      </div>
      <div className="h-64 w-full">{children}</div>
    </div>
  )
}
