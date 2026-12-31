import { useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import AppHeader from '../components/AppHeader'
import AppSidebar from '../components/AppSidebar'
import { useAuth } from '../auth/AuthContext'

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
  const { account, signOut } = useAuth()
  const title = pathname.endsWith('/match') ? 'Job Matching' : pathname.endsWith('/interview') ? 'Interview Preparation' : pageTitles[pathname] ?? 'Dashboard'

  return (
    <div className="min-h-screen bg-canvas">
      <AppSidebar
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={() => setIsMenuOpen(false)}
      />
      <div className="min-h-screen lg:pl-[260px]">
        <AppHeader accountName={account?.displayName || account?.email || 'Your account'} onLogout={() => void signOut()} onMenuClick={() => setIsMenuOpen(true)} title={title} />
        <main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-7 sm:py-8 lg:px-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AppLayout
