import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { AlertCircle, CheckCircle, Loader2, Clock, ArrowRight, GitBranch, Boxes, Plus } from 'lucide-react'
import clsx from 'clsx'
import { getProjects } from '@/api/client'
import { Card, Badge, Button, EmptyState } from '@/components/ui'
import { SkeletonStats, SkeletonCard } from '@/components/ui/Skeleton'
import type { Project } from '@/types'

export function DashboardPage() {
  const { data: projects = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['projects'],
    queryFn: getProjects,
  })

  const ready = projects.filter((p) => p.status === 'ready').length
  const errors = projects.filter((p) => p.status === 'error').length
  const totalNodes = projects.reduce((a, p) => a + p.nodeCount, 0)

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-xl text-text-primary tracking-tight">Dashboard</h1>
          <p className="font-mono text-xs text-text-tertiary mt-0.5">
            {isLoading ? 'Loading\u2026' : `${projects.length} projects`}
          </p>
        </div>
        <Link to="/upload">
          <Button variant="primary" size="sm" aria-label="Create new analysis">
            <Plus size={14} />
            <span className="hidden sm:inline">New analysis</span>
          </Button>
        </Link>
      </div>

      {/* Loading state */}
      {isLoading && (
        <>
          <SkeletonStats />
          <div className="space-y-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <SkeletonCard key={i} lines={2} />
            ))}
          </div>
        </>
      )}

      {/* Error state */}
      {isError && !isLoading && (
        <EmptyState
          icon={<AlertCircle size={36} />}
          title="Failed to load projects"
          description="Could not connect to the server. Please try again."
          action={<Button variant="primary" onClick={() => refetch()}>Retry</Button>}
        />
      )}

      {/* Data loaded */}
      {!isLoading && !isError && (
        <>
          {/* Stats row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-stagger">
            <StatCard
              label="Total nodes"
              value={totalNodes.toLocaleString()}
              icon={<Boxes size={16} className="text-accent-blue" />}
              accent="#3b8ef3"
            />
            <StatCard
              label="Projects ready"
              value={`${ready} / ${projects.length}`}
              icon={<CheckCircle size={16} className="text-accent-green" />}
              accent="#22d3a5"
            />
            <StatCard
              label="Open errors"
              value={errors.toString()}
              icon={<AlertCircle size={16} className="text-accent-red" />}
              accent="#f5433d"
            />
          </div>

          {/* Projects */}
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-widest text-text-tertiary mb-3">
              Recent projects
            </h2>
            {projects.length === 0 ? (
              <EmptyState
                icon={<GitBranch size={36} />}
                title="No projects yet"
                description="Upload a repo or connect GitHub to start mapping your codebase."
                action={
                  <Link to="/upload">
                    <Button variant="primary">Get started</Button>
                  </Link>
                }
              />
            ) : (
              <div className="space-y-2 animate-stagger">
                {projects.map((project) => (
                  <ProjectRow key={project.id} project={project} />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

function StatCard({
  label,
  value,
  icon,
  accent,
}: {
  label: string
  value: string
  icon: React.ReactNode
  accent: string
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3">
        <div
          className="w-7 h-7 rounded-md flex items-center justify-center"
          style={{ background: `${accent}18` }}
        >
          {icon}
        </div>
        <span className="text-[11px] font-mono text-text-tertiary">{label}</span>
      </div>
      <span className="font-display font-bold text-2xl text-text-primary tracking-tight">{value}</span>
    </Card>
  )
}

function ProjectRow({ project }: { project: Project }) {
  const statusConfig = {
    ready: { icon: <CheckCircle size={13} />, color: 'text-accent-green', label: 'ready' },
    error: { icon: <AlertCircle size={13} />, color: 'text-accent-red', label: 'error' },
    analyzing: { icon: <Loader2 size={13} className="animate-spin" />, color: 'text-accent-blue', label: 'analyzing' },
    idle: { icon: <Clock size={13} />, color: 'text-text-tertiary', label: 'idle' },
  }[project.status]

  return (
    <Link to={`/graph/${project.id}`} aria-label={`View ${project.name} graph`}>
      <Card className="flex items-center gap-4 px-4 py-3 hover:border-border-default hover:bg-bg-elevated transition-all group cursor-pointer">
        <div className={clsx('shrink-0', statusConfig.color)} aria-label={`Status: ${statusConfig.label}`}>{statusConfig.icon}</div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="font-mono font-medium text-sm text-text-primary">{project.name}</span>
            {project.errorCount > 0 && (
              <Badge variant="red">{project.errorCount} errors</Badge>
            )}
          </div>
          <span className="font-mono text-[11px] text-text-tertiary truncate block">
            {project.repoUrl ?? 'local upload'}
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 shrink-0">
          {project.language.map((l) => (
            <Badge key={l} variant="gray">{l}</Badge>
          ))}
        </div>

        {project.nodeCount > 0 && (
          <div className="text-right shrink-0 hidden sm:block">
            <div className="font-mono text-sm font-medium text-text-primary">{project.nodeCount}</div>
            <div className="font-mono text-[10px] text-text-tertiary">nodes</div>
          </div>
        )}

        <div className="text-right shrink-0 hidden md:block">
          <div className="font-mono text-[11px] text-text-tertiary">{project.lastAnalysis ?? '\u2014'}</div>
        </div>

        <ArrowRight size={14} className="text-text-tertiary group-hover:text-text-secondary shrink-0 transition-colors" />
      </Card>
    </Link>
  )
}
