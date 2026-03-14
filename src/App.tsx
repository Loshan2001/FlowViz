import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { AppSidebar } from '@/components/layout/AppSidebar'
import { HomePage } from '@/pages/HomePage'
import { DashboardPage } from '@/pages/DashboardPage'
import { ProjectsPage } from '@/pages/ProjectsPage'
import { UploadPage } from '@/pages/UploadPage'
import { GraphViewerPage } from '@/pages/GraphViewerPage'
import { SettingsPage } from '@/pages/SettingsPage'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 30_000 },
  },
})

function AppShell() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-bg-base text-text-primary">
      <AppSidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Outlet />
      </main>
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
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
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

function HelpPage() {
  return (
    <div className="flex-1 overflow-y-auto p-6 max-w-2xl space-y-6">
      <div>
        <h1 className="font-display font-bold text-xl text-text-primary tracking-tight">Help</h1>
        <p className="font-mono text-xs text-text-tertiary mt-0.5">Getting started with FlowViz</p>
      </div>
      <div className="space-y-3">
        {[
          ['Upload a project', 'Zip your project folder and drag it onto the upload page. We support .zip and .tar.gz archives.'],
          ['Connect GitHub', 'Paste a GitHub URL or use OAuth to grant read-only access to selected repos.'],
          ['Reading the graph', 'Each node is a file, class, or function. Solid edges are resolved calls; dashed red edges are broken references.'],
          ['Filtering', 'Use the filter bar to show only certain node types, or search by name and file path.'],
          ['Node details', 'Click any node to see its call relationships, file location, and any error details in the right panel.'],
        ].map(([title, body]) => (
          <div key={title} className="rounded-lg border border-border-subtle bg-bg-surface p-4">
            <h3 className="font-mono text-sm font-medium text-text-primary mb-1">{title}</h3>
            <p className="font-mono text-xs text-text-tertiary leading-relaxed">{body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
