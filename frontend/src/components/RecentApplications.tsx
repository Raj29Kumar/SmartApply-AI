import { Link } from 'react-router'
import AppIcon from './AppIcon'
import type { ApplicationStatus, RecentApplication } from '../types/dashboard'

interface RecentApplicationsProps {
  applications: RecentApplication[]
}

const statusStyles: Record<ApplicationStatus, string> = {
  Applied: 'bg-indigo-50 text-indigo-700',
  Interviewing: 'bg-blue-50 text-blue-700',
  Offer: 'bg-emerald-50 text-emerald-700',
  Rejected: 'bg-rose-50 text-rose-700',
  Withdrawn: 'bg-slate-100 text-slate-700',
}

function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[status]}`}>
      {status}
    </span>
  )
}

function RecentApplications({ applications }: RecentApplicationsProps) {
  return (
    <section
      aria-labelledby="recent-applications-title"
      className="overflow-hidden rounded-xl border border-line bg-white shadow-sm"
    >
      <div className="flex items-center justify-between gap-4 px-5 py-5 sm:px-6">
        <div>
          <h2 id="recent-applications-title" className="text-base font-semibold text-ink">
            Recent applications
          </h2>
          <p className="mt-1 text-sm text-muted">Your latest tracked roles</p>
        </div>
        <Link
          className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-brand hover:bg-indigo-50 focus-visible:outline-brand"
          to="/applications"
        >
          View all <AppIcon className="size-4" name="arrow" />
        </Link>
      </div>

      {applications.length === 0 ? (
        <div className="border-t border-line px-6 py-12 text-center">
          <p className="font-medium text-ink">No tracked applications yet</p>
          <p className="mt-1 text-sm text-muted">
            Save a job first, then start tracking it after you apply.
          </p>
        </div>
      ) : (
        <>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <caption className="sr-only">Recent tracked job applications</caption>
              <thead>
                <tr className="border-y border-line bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-6 py-3" scope="col">Role</th>
                  <th className="px-4 py-3" scope="col">Location</th>
                  <th className="px-4 py-3" scope="col">Applied</th>
                  <th className="px-4 py-3" scope="col">Status</th>
                  <th className="px-6 py-3" scope="col"><span className="sr-only">Open application</span></th>
                </tr>
              </thead>
              <tbody>
                {applications.map((application) => (
                  <tr className="border-b border-line last:border-b-0 hover:bg-slate-50/60" key={application.id}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className={`grid size-10 shrink-0 place-items-center rounded-xl text-sm font-semibold ${application.companyColor}`}>
                          {application.initials}
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-ink">{application.role}</span>
                          <span className="mt-0.5 block text-xs text-muted">{application.company}</span>
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-slate-600">{application.location}</td>
                    <td className="px-4 py-4 text-sm text-slate-600">{application.appliedDate}</td>
                    <td className="px-4 py-4"><StatusBadge status={application.status} /></td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        aria-label={`View ${application.role} at ${application.company}`}
                        className="inline-grid size-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-ink focus-visible:outline-brand"
                        to={`/applications/${application.id}`}
                      >
                        <AppIcon className="size-4" name="arrow" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="divide-y divide-line md:hidden">
            {applications.map((application) => (
              <li key={application.id}>
                <Link
                  className="flex min-h-20 items-center gap-3 px-5 py-4 hover:bg-slate-50 focus-visible:outline-brand sm:px-6"
                  to={`/applications/${application.id}`}
                >
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl text-sm font-semibold ${application.companyColor}`}>
                    {application.initials}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-ink">{application.role}</span>
                    <span className="mt-1 block truncate text-xs text-muted">
                      {application.company} · {application.appliedDate}
                    </span>
                  </span>
                  <StatusBadge status={application.status} />
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}

export default RecentApplications
