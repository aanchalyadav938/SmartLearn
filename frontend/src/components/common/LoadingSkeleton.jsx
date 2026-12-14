export default function LoadingSkeleton({ rows = 3, className = '' }) {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="animate-pulse rounded-2xl bg-slate-200/70 p-4">
          <div className="mb-3 h-4 w-1/3 rounded bg-slate-300/80" />
          <div className="h-3 w-2/3 rounded bg-slate-300/60" />
        </div>
      ))}
    </div>
  )
}
