import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { AppSidebar } from '@/components/layout/AppSidebar'
import { MobileNav } from '@/components/layout/MobileNav'
import { HomePage } from '@/pages/HomePage'
import { DashboardPage } from '@/pages/DashboardPage'
import { ProjectsPage } from '@/pages/ProjectsPage'
import { UploadPage } from '@/pages/UploadPage'
import { GraphViewerPage } from '@/pages/GraphViewerPage'
import { SettingsPage } from '@/pages/SettingsPage'
import { HelpPage } from '@/pages/HelpPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 30_000 },
  },
})

function AppShell() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-bg-base text-text-primary">
      <AppSidebar />
      <main className="flex-1 flex flex-col overflow-hidden pb-14 sm:pb-0">
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
      <MobileNav />
    </div>
  )
}

function HomeLayout() {
  return (
    <div className="w-screen min-h-screen overflow-x-hidden bg-bg-base text-text-primary">
      <HomePage />
    </div>
  )
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ErrorBoundary>
          <Routes>
            {/* Full-width public landing */}
            <Route path="/" element={<HomeLayout />} />

            {/* App shell with sidebar */}
            <Route element={<AppShell />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/upload" element={<UploadPage />} />
              <Route path="/graph/:projectId" element={<GraphViewerPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/help" element={<HelpPage />} />

              {/* 404 catch-all */}
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </ErrorBoundary>
      </BrowserRouter>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#161b24',
            color: '#e8edf5',
            border: '1px solid rgba(255,255,255,0.08)',
            fontFamily: 'Geist Mono, monospace',
            fontSize: '12px',
            borderRadius: '8px',
          },
        }}
      />
    </QueryClientProvider>
  )
}
