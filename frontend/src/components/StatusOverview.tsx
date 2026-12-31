import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import type { StatusSlice } from '../types/dashboard'

interface StatusOverviewProps {
  data: StatusSlice[]
}

interface TooltipPayload {
  name?: string
  value?: number
  color?: string
}

interface ChartTooltipProps {
  active?: boolean
  payload?: TooltipPayload[]
}

function ChartTooltip({ active, payload }: ChartTooltipProps) {
  const item = payload?.[0]

  if (!active || !item) {
    return null
  }

  return (
    <div className="rounded-lg border border-line bg-white px-3 py-2 text-sm shadow-lg">
      <span className="font-medium text-ink">{item.name}</span>
      <span className="ml-2 text-muted">{item.value} applications</span>
    </div>
  )
}

function StatusOverview({ data }: StatusOverviewProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0)

  return (
    <section
      aria-labelledby="status-overview-title"
      className="rounded-xl border border-line bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="status-overview-title" className="text-base font-semibold text-ink">
            Application status
          </h2>
          <p className="mt-1 text-sm text-muted">A snapshot of your tracked applications</p>
        </div>
        <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
          {total} total
        </span>
      </div>

      {total === 0 ? (
        <div className="mt-6 grid min-h-56 place-items-center rounded-lg bg-slate-50 px-5 text-center">
          <div>
            <p className="font-medium text-ink">No application activity yet</p>
            <p className="mt-1 max-w-xs text-sm text-muted">
              Start tracking a role after you apply to see your status overview.
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-4 grid items-center gap-4 sm:grid-cols-[minmax(150px,0.9fr)_1.1fr]">
          <div
            aria-label={`Application status chart: ${data.map((item) => `${item.name} ${item.value}`).join(', ')}`}
            className="h-52 min-w-0"
            role="img"
          >
            <ResponsiveContainer height="100%" width="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  innerRadius="65%"
                  outerRadius="88%"
                  paddingAngle={3}
                  stroke="none"
                >
                  {data.map((entry) => (
                    <Cell fill={entry.color} key={entry.name} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <span className="sr-only">{`${total} tracked applications in total.`}</span>
          </div>
          <ul aria-label="Application statuses" className="space-y-3">
            {data.map((item) => (
              <li className="flex items-center justify-between gap-3 text-sm" key={item.name}>
                <span className="flex min-w-0 items-center gap-2.5 text-slate-600">
                  <span
                    aria-hidden="true"
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.name}
                </span>
                <span className="font-semibold tabular-nums text-ink">{item.value}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

export default StatusOverview
