import AppIcon from './AppIcon'
import type { DashboardMetric } from '../types/dashboard'

interface MetricCardProps {
  metric: DashboardMetric
}

function MetricCard({ metric }: MetricCardProps) {
  return (
    <article className="rounded-xl border border-line bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted">{metric.label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-ink">
            {metric.value}
          </p>
        </div>
        <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${metric.accentClass}`}>
          <AppIcon className="size-5" name={metric.icon} />
        </span>
      </div>
      <p className="mt-4 text-xs text-muted">{metric.deltaLabel}</p>
    </article>
  )
}

export default MetricCard
