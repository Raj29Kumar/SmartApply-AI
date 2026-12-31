import { lazy, Suspense } from 'react'
import AppIcon from '../components/AppIcon'
import MetricCard from '../components/MetricCard'
import RecentApplications from '../components/RecentApplications'
import type { DashboardData } from '../types/dashboard'
import { mockDashboardData } from '../utils/mockDashboardData'
import { Link } from 'react-router'

const StatusOverview = lazy(() => import('../components/StatusOverview'))

export type DashboardViewState =
  | { status: 'loading' }
  | { status: 'error'; message: string; onRetry?: () => void }
  | { status: 'ready'; data: DashboardData }

interface DashboardPageProps {
  viewState?: DashboardViewState
}

function DashboardLoadingState() {
  return (
    <div aria-label="Loading dashboard" aria-live="polite" className="space-y-6" role="status">
      <span className="sr-only">Loading dashboard content</span>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div className="h-36 animate-pulse rounded-xl border border-line bg-white" key={index} />
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.5fr]">
        <div className="h-80 animate-pulse rounded-xl border border-line bg-white" />
        <div className="h-80 animate-pulse rounded-xl border border-line bg-white" />
      </div>
    </div>
  )
}

function DashboardErrorState({
  message,
  onRetry,
}: {
  message: string
  onRetry?: () => void
}) {
  return (
    <div
      aria-live="assertive"
      className="rounded-xl border border-rose-200 bg-rose-50 p-5 sm:p-6"
      role="alert"
    >
      <h2 className="font-semibold text-rose-900">Dashboard could not be displayed</h2>
      <p className="mt-1 text-sm text-rose-800">{message}</p>
      {onRetry && (
        <button
          className="mt-4 inline-flex min-h-11 items-center rounded-lg border border-rose-300 bg-white px-4 text-sm font-semibold text-rose-900 hover:bg-rose-100 focus-visible:outline-rose-700"
          onClick={onRetry}
          type="button"
        >
          Try again
        </button>
      )}
    </div>
  )
}

function DashboardPage({
  viewState = { status: 'ready', data: mockDashboardData },
}: DashboardPageProps) {
  return (
    <div className="space-y-6 sm:space-y-8">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-brand">Your job search, at a glance</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Welcome back, Alex
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">
            Keep your search moving. Here’s where your applications stand.
          </p>
        </div>
        <Link
          className="inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-hover focus-visible:outline-brand"
          to="/jobs"
        >
          <AppIcon className="size-4" name="plus" />
          Add a job
        </Link>
      </section>

      {viewState.status === 'loading' ? (
        <DashboardLoadingState />
      ) : viewState.status === 'error' ? (
        <DashboardErrorState
          message={viewState.message}
          {...(viewState.onRetry ? { onRetry: viewState.onRetry } : {})}
        />
      ) : (
        <DashboardContent data={viewState.data} />
      )}
    </div>
  )
}

function DashboardContent({ data }: { data: DashboardData }) {
  return (
    <>
      <section aria-label="Application totals" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.metrics.map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </section>

      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.5fr]">
        <Suspense
          fallback={
            <div
              aria-label="Loading application status overview"
              className="h-80 animate-pulse rounded-xl border border-line bg-white"
              role="status"
            />
          }
        >
          <StatusOverview data={data.statusBreakdown} />
        </Suspense>
        <RecentApplications applications={data.recentApplications} />
      </div>

      <section aria-labelledby="quick-actions-title">
        <div className="mb-3">
          <h2 id="quick-actions-title" className="text-base font-semibold text-ink">
            Quick actions
          </h2>
          <p className="mt-1 text-sm text-muted">Pick up where your job search needs you.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <QuickAction
            description="Save a role to compare it with your current resume."
            icon="jobs"
            label="Add a job"
            to="/jobs"
          />
          <QuickAction
            description="Review the resume you’re using for this search."
            icon="resume"
            label="Manage resume"
            to="/resume"
          />
          <QuickAction
            description="Open a saved role to prepare role-specific questions."
            icon="interview"
            label="Prepare for an interview"
            to="/interview"
          />
        </div>
      </section>
    </>
  )
}

function QuickAction({
  description,
  icon,
  label,
  to,
}: {
  description: string
  icon: 'jobs' | 'resume' | 'interview'
  label: string
  to: string
}) {
  return (
    <Link
      className="group flex min-h-24 items-center gap-4 rounded-xl border border-line bg-white p-4 shadow-sm transition-colors hover:border-indigo-200 hover:bg-indigo-50/40 focus-visible:outline-brand sm:p-5"
      to={to}
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-indigo-50 text-brand">
        <AppIcon className="size-5" name={icon} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-ink">{label}</span>
        <span className="mt-1 block text-xs leading-5 text-muted">{description}</span>
      </span>
      <AppIcon className="size-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-brand" name="arrow" />
    </Link>
  )
}

export default DashboardPage
