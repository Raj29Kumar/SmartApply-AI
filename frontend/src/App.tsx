import { Navigate, Outlet, Route, Routes, useParams } from 'react-router'
import AppLayout from './layouts/AppLayout'
import DashboardPage from './pages/DashboardPage'
import NavigationPlaceholderPage from './pages/NavigationPlaceholderPage'
import AuthPage from './pages/AuthPage'
import { useAuth } from './auth/AuthContext'
import { ApplicationsPage, JobAiPage, JobsPage, ResumePage, SettingsPage } from './pages/WorkspacePages'

function MatchRoute() { const { jobId = '' } = useParams(); return <JobAiPage jobId={jobId} mode="match" /> }
function InterviewRoute() { const { jobId = '' } = useParams(); return <JobAiPage jobId={jobId} mode="interview" /> }

function ProtectedArea() {
  const { account, loading } = useAuth()
  if (loading) return <main className="grid min-h-screen place-items-center text-sm text-muted" role="status">Loading your workspace…</main>
  return account ? <Outlet /> : <Navigate replace to="/login" />
}

function App() {
  const { account, loading } = useAuth()
  return (
    <Routes>
      <Route path="/login" element={loading ? null : account ? <Navigate replace to="/dashboard" /> : <AuthPage mode="login" />} />
      <Route path="/register" element={loading ? null : account ? <Navigate replace to="/dashboard" /> : <AuthPage mode="register" />} />
      <Route element={<ProtectedArea />}>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate replace to="/dashboard" />} />
          <Route element={<DashboardPage />} path="/dashboard" />
          <Route element={<ResumePage />} path="/resume" />
          <Route element={<JobsPage />} path="/jobs" />
          <Route element={<ApplicationsPage />} path="/applications" />
          <Route element={<Navigate replace to="/jobs" />} path="/matching" />
          <Route element={<Navigate replace to="/jobs" />} path="/interview" />
          <Route element={<MatchRoute />} path="/jobs/:jobId/match" />
          <Route element={<InterviewRoute />} path="/jobs/:jobId/interview" />
          <Route element={<SettingsPage />} path="/settings" />
          <Route element={<NavigationPlaceholderPage title="Page not found" />} path="*" />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
