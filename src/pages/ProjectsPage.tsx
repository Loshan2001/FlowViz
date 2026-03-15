import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Search, AlertCircle, CheckCircle, Loader2, Clock, Trash2, RefreshCw } from 'lucide-react'
import clsx from 'clsx'
import toast from 'react-hot-toast'
import { getProjects, deleteProject, rerunAnalysis } from '@/api/client'
import { Badge, Button, Card, EmptyState } from '@/components/ui'
import { SkeletonTable } from '@/components/ui/Skeleton'
import { useDebounce } from '@/hooks/useDebounce'
import type { Project } from '@/types'

export function ProjectsPage() {
  const queryClient = useQueryClient()
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 250)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const { data: allProjects = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['projects'],
    queryFn: getProjects,
  })

  const deleteMutation = useMutation({
    mutationFn: deleteProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      toast.success('Project deleted')
      setDeletingId(null)
    },
    onError: () => {
      setDeletingId(null)
    },
  })

  const rerunMutation = useMutation({
    mutationFn: rerunAnalysis,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      toast.success('Re-analysis started')
    },
  })

  const projects = allProjects.filter((p) =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase()),
  )

  const handleDelete = (project: Project) => {
    if (deletingId === project.id) {
      deleteMutation.mutate(project.id)
    } else {
      setDeletingId(project.id)
      // Auto-cancel confirm after 3s
      setTimeout(() => setDeletingId((prev) => (prev === project.id ? null : prev)), 3000)
    }
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-xl text-text-primary tracking-tight">Projects</h1>
          <p className="font-mono text-xs text-text-tertiary mt-0.5">
            {isLoading ? 'Loading\u2026' : `${allProjects.length} total`}
          </p>
        </div>
        <Link to="/upload">
          <Button variant="primary" size="sm" aria-label="Create new project">
            <Plus size={14} />
            New
          </Button>
        </Link>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2 bg-bg-elevated border border-border-subtle rounded-lg px-3 py-2 focus-within:border-border-strong transition-colors max-w-sm">
        <Search size={14} className="text-text-tertiary" aria-hidden="true" />
        <input
          type="text"
          placeholder="Search projects\u2026"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent font-mono text-sm text-text-primary placeholder-text-tertiary outline-none w-full"
          aria-label="Search projects"
        />
      </div>

      {/* Loading */}
      {isLoading && <SkeletonTable rows={4} cols={5} />}

      {/* Error */}
      {isError && !isLoading && (
        <EmptyState
          icon={<AlertCircle size={32} />}
          title="Failed to load projects"
          description="Could not connect to the server."
          action={<Button variant="primary" onClick={() => refetch()}>Retry</Button>}
        />
      )}

      {/* Table */}
      {!isLoading && !isError && (
        <>
          {projects.length === 0 ? (
            <EmptyState
              icon={<Search size={32} />}
              title="No projects found"
              description={search ? `No projects match "${search}"` : 'Upload a repo to get started.'}
              action={
                !search ? (
                  <Link to="/upload">
                    <Button variant="primary">Upload project</Button>
                  </Link>
                ) : undefined
              }
            />
          ) : (
            <Card className="overflow-hidden">
              {/* Table header */}
              <div className="hidden sm:grid grid-cols-[2fr_1fr_1fr_80px_80px_auto] gap-4 px-4 py-2.5 border-b border-border-subtle">
                {['Project', 'Language', 'Status', 'Nodes', 'Errors', ''].map((h) => (
                  <span key={h} className="font-mono text-[10px] uppercase tracking-widest text-text-tertiary">
                    {h}
                  </span>
                ))}
              </div>

              {/* Rows */}
              <div className="divide-y divide-border-subtle animate-stagger">
                {projects.map((project) => (
                  <ProjectTableRow
                    key={project.id}
                    project={project}
                    deletingId={deletingId}
                    onDelete={handleDelete}
                    onRerun={(id) => rerunMutation.mutate(id)}
                    isRerunning={rerunMutation.isPending}
                  />
                ))}
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  )
}

function ProjectTableRow({
  project,
  deletingId,
  onDelete,
  onRerun,
  isRerunning,
}: {
  project: Project
  deletingId: string | null
  onDelete: (project: Project) => void
  onRerun: (id: string) => void
  isRerunning: boolean
}) {
  const isConfirmingDelete = deletingId === project.id
  const statusConfig = {
    ready: { icon: <CheckCircle size={13} />, color: 'text-accent-green', label: 'ready' },
    error: { icon: <AlertCircle size={13} />, color: 'text-accent-red', label: 'error' },
    analyzing: { icon: <Loader2 size={13} className="animate-spin" />, color: 'text-accent-blue', label: 'analyzing' },
    idle: { icon: <Clock size={13} />, color: 'text-text-tertiary', label: 'idle' },
  }[project.status]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1fr_80px_80px_auto] gap-2 sm:gap-4 px-4 py-3 hover:bg-bg-elevated transition-colors items-center group">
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
      <div className="hidden sm:flex flex-wrap gap-1">
        {project.language.map((l) => (
          <Badge key={l} variant="gray">{l}</Badge>
        ))}
      </div>

      {/* Status */}
      <div className={clsx('hidden sm:flex items-center gap-1.5 font-mono text-xs', statusConfig.color)}>
        {statusConfig.icon}
        {statusConfig.label}
      </div>

      {/* Nodes */}
      <span className="hidden sm:block font-mono text-sm text-text-secondary">
        {project.nodeCount > 0 ? project.nodeCount : '\u2014'}
      </span>

      {/* Errors */}
      <span className={clsx('hidden sm:block font-mono text-sm', project.errorCount > 0 ? 'text-accent-red' : 'text-text-tertiary')}>
        {project.nodeCount > 0 ? project.errorCount : '\u2014'}
      </span>

      {/* Actions */}
      <div className="flex items-center gap-1 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
        <button
          title="Re-run analysis"
          aria-label={`Re-run analysis for ${project.name}`}
          onClick={() => onRerun(project.id)}
          disabled={isRerunning || project.status === 'analyzing'}
          className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-bg-overlay text-text-tertiary hover:text-text-secondary transition-all disabled:opacity-40"
        >
          <RefreshCw size={13} className={isRerunning ? 'animate-spin' : ''} />
        </button>
        <button
          title={isConfirmingDelete ? 'Click again to confirm' : 'Delete'}
          aria-label={`Delete ${project.name}`}
          onClick={() => onDelete(project)}
          className={clsx(
            'h-7 flex items-center justify-center rounded-md transition-all text-xs font-mono',
            isConfirmingDelete
              ? 'bg-accent-red/15 text-accent-red border border-accent-red/30 px-2 gap-1'
              : 'w-7 hover:bg-accent-red/10 text-text-tertiary hover:text-accent-red',
          )}
        >
          <Trash2 size={13} />
          {isConfirmingDelete && <span>confirm?</span>}
        </button>
      </div>
    </div>
  )
}
