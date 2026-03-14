import { Link } from 'react-router-dom'
import { Plus, Search, AlertCircle, CheckCircle, Loader2, Clock, Trash2, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import clsx from 'clsx'
import { mockProjects } from '@/utils/mockData'
import { Badge, Button, Card, EmptyState } from '@/components/ui'
import type { Project } from '@/types'

export function ProjectsPage() {
  const [search, setSearch] = useState('')
  const projects = mockProjects.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-xl text-text-primary tracking-tight">Projects</h1>
          <p className="font-mono text-xs text-text-tertiary mt-0.5">{mockProjects.length} total</p>
        </div>
        <Link to="/upload">
          <Button variant="primary" size="sm">
            <Plus size={14} />
            New
          </Button>
        </Link>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2 bg-bg-elevated border border-border-subtle rounded-lg px-3 py-2 focus-within:border-border-strong transition-colors max-w-sm">
        <Search size={14} className="text-text-tertiary" />
        <input
          type="text"
          placeholder="Search projects…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent font-mono text-sm text-text-primary placeholder-text-tertiary outline-none"
        />
      </div>

      {/* Table */}
      {projects.length === 0 ? (
        <EmptyState
          icon={<Search size={32} />}
          title="No projects found"
          description={`No projects match "${search}"`}
        />
      ) : (
        <Card className="overflow-hidden">
          {/* Table header */}
          <div className="grid grid-cols-[2fr_1fr_1fr_80px_80px_auto] gap-4 px-4 py-2.5 border-b border-border-subtle">
            {['Project', 'Language', 'Status', 'Nodes', 'Errors', ''].map((h) => (
              <span key={h} className="font-mono text-[10px] uppercase tracking-widest text-text-tertiary">
                {h}
              </span>
            ))}
          </div>

          {/* Rows */}
          <div className="divide-y divide-border-subtle animate-stagger">
            {projects.map((project) => (
              <ProjectTableRow key={project.id} project={project} />
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}

function ProjectTableRow({ project }: { project: Project }) {
  const statusConfig = {
    ready: { icon: <CheckCircle size={13} />, color: 'text-accent-green', label: 'ready', badge: 'green' as const },
    error: { icon: <AlertCircle size={13} />, color: 'text-accent-red', label: 'error', badge: 'red' as const },
    analyzing: { icon: <Loader2 size={13} className="animate-spin" />, color: 'text-accent-blue', label: 'analyzing', badge: 'blue' as const },
    idle: { icon: <Clock size={13} />, color: 'text-text-tertiary', label: 'idle', badge: 'gray' as const },
  }[project.status]

  return (
    <div className="grid grid-cols-[2fr_1fr_1fr_80px_80px_auto] gap-4 px-4 py-3 hover:bg-bg-elevated transition-colors items-center group">
      {/* Name */}
      <Link to={`/graph/${project.id}`} className="min-w-0">
        <div className="font-mono text-sm font-medium text-text-primary hover:text-accent-blue transition-colors truncate">
          {project.name}
        </div>
        {project.repoUrl && (
          <div className="font-mono text-[11px] text-text-tertiary truncate mt-0.5">
            {project.repoUrl.replace('https://github.com/', '')}
          </div>
        )}
      </Link>

      {/* Language */}
      <div className="flex flex-wrap gap-1">
        {project.language.map((l) => (
          <Badge key={l} variant="gray">{l}</Badge>
        ))}
      </div>

      {/* Status */}
      <div className={clsx('flex items-center gap-1.5 font-mono text-xs', statusConfig.color)}>
        {statusConfig.icon}
        {statusConfig.label}
      </div>

      {/* Nodes */}
      <span className="font-mono text-sm text-text-secondary">
        {project.nodeCount > 0 ? project.nodeCount : '—'}
      </span>

      {/* Errors */}
      <span className={clsx('font-mono text-sm', project.errorCount > 0 ? 'text-accent-red' : 'text-text-tertiary')}>
        {project.nodeCount > 0 ? project.errorCount : '—'}
      </span>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          title="Re-run analysis"
          className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-bg-overlay text-text-tertiary hover:text-text-secondary transition-all"
        >
          <RefreshCw size={13} />
        </button>
        <button
          title="Delete"
          className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-accent-red/10 text-text-tertiary hover:text-accent-red transition-all"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  )
}
