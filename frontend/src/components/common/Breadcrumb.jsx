import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 text-sm text-slate-500">
      {items.map((item, index) => {
        const isLast = index === items.length - 1
        return (
          <span key={`${item.label}-${index}`} className="inline-flex items-center gap-1">
            {index > 0 && <ChevronRight className="h-3.5 w-3.5" />}
            {isLast || !item.to ? (
              <span className={isLast ? 'font-medium text-slate-800' : ''}>{item.label}</span>
            ) : (
              <Link to={item.to} className="hover:text-brand-700">
                {item.label}
              </Link>
            )}
          </span>
        )
      })}
    </nav>
  )
}
