import AppIcon from './AppIcon'

interface AppHeaderProps {
  title: string
  onMenuClick: () => void
}

function AppHeader({ title, onMenuClick }: AppHeaderProps) {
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
        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium text-ink">Alex Smith</p>
          <p className="text-xs text-muted">Job seeker</p>
        </div>
        <div
          aria-label="Alex Smith"
          className="grid size-10 place-items-center rounded-full bg-indigo-100 text-xs font-semibold text-brand"
          role="img"
        >
          AS
        </div>
      </div>
    </header>
  )
}

export default AppHeader
