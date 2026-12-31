import { NavLink } from 'react-router'
import AppIcon, { type AppIconName } from './AppIcon'

interface AppSidebarProps {
  isOpen: boolean
  onNavigate: () => void
  onClose: () => void
}

interface NavigationItem {
  label: string
  to: string
  icon: AppIconName
}

const navigationItems: NavigationItem[] = [
  { label: 'Dashboard', to: '/dashboard', icon: 'dashboard' },
  { label: 'Resume', to: '/resume', icon: 'resume' },
  { label: 'Jobs', to: '/jobs', icon: 'jobs' },
  { label: 'Applications', to: '/applications', icon: 'briefcase' },
  { label: 'Job Matching', to: '/matching', icon: 'matching' },
  { label: 'Interview Preparation', to: '/interview', icon: 'interview' },
  { label: 'Settings', to: '/settings', icon: 'settings' },
]

function AppSidebar({ isOpen, onNavigate, onClose }: AppSidebarProps) {
  return (
    <>
      {isOpen && (
        <button
          aria-label="Close navigation menu"
          className="fixed inset-0 z-30 bg-slate-950/35 lg:hidden"
          onClick={onClose}
          type="button"
        />
      )}
      <aside
        aria-label="Application sidebar"
        className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-line bg-surface transition-transform duration-200 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-[76px] items-center gap-3 border-b border-line px-6">
          <div className="grid size-9 place-items-center rounded-xl bg-brand text-sm font-bold text-white">
            S
          </div>
          <span className="text-base font-semibold tracking-tight text-ink">
            SmartApply <span className="text-brand">AI</span>
          </span>
          <button
            aria-label="Close navigation menu"
            className="ml-auto grid size-10 place-items-center rounded-lg text-muted hover:bg-slate-100 focus-visible:outline-brand lg:hidden"
            onClick={onClose}
            type="button"
          >
            <AppIcon className="size-5" name="close" />
          </button>
        </div>

        <nav aria-label="Main navigation" className="flex-1 space-y-1 px-3 py-6">
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            Workspace
          </p>
          {navigationItems.map((item) => (
            <NavLink
              aria-label={item.label}
              className={({ isActive }) =>
                `group flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-brand ${
                  isActive
                    ? 'bg-indigo-50 text-brand'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-ink'
                }`
              }
              key={item.to}
              onClick={onNavigate}
              to={item.to}
            >
              {({ isActive }) => (
                <>
                  <AppIcon
                    className={`size-[19px] shrink-0 ${isActive ? 'text-brand' : 'text-slate-400 group-hover:text-slate-600'}`}
                    name={item.icon}
                  />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-line p-4">
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <div className="grid size-9 shrink-0 place-items-center rounded-full bg-indigo-100 text-xs font-semibold text-brand">
              ?
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">Your account</p>
              <p className="truncate text-xs text-muted">Personal workspace</p>
            </div>
            <AppIcon className="ml-auto size-4 text-slate-400" name="more" />
          </div>
        </div>
      </aside>
    </>
  )
}

export default AppSidebar
