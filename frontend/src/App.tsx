import { Navigate, Route, Routes } from 'react-router'
import AppLayout from './layouts/AppLayout'
import DashboardPage from './pages/DashboardPage'
import NavigationPlaceholderPage from './pages/NavigationPlaceholderPage'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate replace to="/dashboard" />} />
        <Route element={<DashboardPage />} path="/dashboard" />
        <Route element={<NavigationPlaceholderPage title="Resume" />} path="/resume" />
        <Route element={<NavigationPlaceholderPage title="Jobs" />} path="/jobs" />
        <Route
          element={<NavigationPlaceholderPage title="Applications" />}
          path="/applications"
        />
        <Route element={<NavigationPlaceholderPage title="Job Matching" />} path="/matching" />
        <Route
          element={<NavigationPlaceholderPage title="Interview Preparation" />}
          path="/interview"
        />
        <Route element={<NavigationPlaceholderPage title="Settings" />} path="/settings" />
        <Route element={<NavigationPlaceholderPage title="Page not found" />} path="*" />
      </Route>
    </Routes>
  )
}

export default App
