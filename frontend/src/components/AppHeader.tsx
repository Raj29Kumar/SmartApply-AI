import { Link } from 'react-router'
import AppIcon from './AppIcon'

interface AppHeaderProps {
  title: string
  onMenuClick: () => void
  onLogout: () => void
  accountName: string
}

function AppHeader({ title, onMenuClick, onLogout, accountName }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-line bg-white/95 px-4 backdrop-blur sm:px-7 lg:px-10">
      <div className="flex min-w-0 items-center gap-3">
        <button
          aria-label="Open navigation menu"
          className="grid size-10 shrink-0 place-items-center rounded-lg text-slate-600 hover:bg-slate-100 focus-visible:outline-brand lg:hidden"
          onClick={onMenuClick}
          type="button"
        >
          <AppIcon className="size-5" name="menu" />
        </button>
        <div className="min-w-0">
          <p className="hidden text-xs text-muted sm:block">Workspace</p>
          <h1 className="truncate text-lg font-semibold tracking-tight text-ink sm:text-xl">
            {title}
          </h1>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Link aria-label={`Open settings for ${accountName}`} className="hidden size-10 place-items-center rounded-full bg-indigo-100 text-xs font-semibold text-brand hover:bg-indigo-200 sm:grid" to="/settings"><AppIcon className="size-5" name="settings" /></Link>
        <button className="min-h-10 rounded-lg px-2 text-xs font-semibold text-muted hover:bg-slate-100 hover:text-ink sm:px-3 sm:text-sm" onClick={onLogout} type="button">Log out</button>
      </div>
    </header>
  )
}

export default AppHeader
