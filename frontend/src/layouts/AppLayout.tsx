import { useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import AppHeader from '../components/AppHeader'
import AppSidebar from '../components/AppSidebar'

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/resume': 'Resume',
  '/jobs': 'Jobs',
  '/applications': 'Applications',
  '/matching': 'Job Matching',
  '/interview': 'Interview Preparation',
  '/settings': 'Settings',
}

function AppLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const title = pageTitles[pathname] ?? 'Dashboard'

  return (
    <div className="min-h-screen bg-canvas">
      <AppSidebar
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={() => setIsMenuOpen(false)}
      />
      <div className="min-h-screen lg:pl-[260px]">
        <AppHeader onMenuClick={() => setIsMenuOpen(true)} title={title} />
        <main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-7 sm:py-8 lg:px-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AppLayout
