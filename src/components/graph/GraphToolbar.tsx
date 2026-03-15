import { useCallback } from 'react'
import { Search, Filter, Map, Sidebar, RotateCcw, Download, Share2 } from 'lucide-react'
import clsx from 'clsx'
import toast from 'react-hot-toast'
import { useAppStore } from '@/store/appStore'

interface GraphToolbarProps {
  onResetView?: () => void
}

export function GraphToolbar({ onResetView }: GraphToolbarProps) {
  const { filters, setSearchQuery, toggleMiniMap, toggleFilterPanel, toggleSidebar, panel, currentAnalysis } = useAppStore()

  const handleExport = useCallback(() => {
    if (!currentAnalysis) return

    const exportData = {
      projectName: currentAnalysis.projectName,
      exportedAt: new Date().toISOString(),
      totalNodes: currentAnalysis.totalNodes,
      totalEdges: currentAnalysis.totalEdges,
      nodes: currentAnalysis.nodes,
      edges: currentAnalysis.edges,
    }

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${currentAnalysis.projectName}-flowviz-export.json`
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Graph exported as JSON')
  }, [currentAnalysis])

  const handleShare = useCallback(() => {
    const url = window.location.href
    navigator.clipboard.writeText(url).then(
      () => toast.success('Link copied to clipboard'),
      () => toast.error('Failed to copy link'),
    )
  }, [])

  return (
    <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border-subtle bg-bg-surface">
      {/* Search */}
      <div className="flex items-center gap-2 flex-1 max-w-xs bg-bg-elevated border border-border-subtle rounded-lg px-3 py-1.5 focus-within:border-border-strong transition-colors">
        <Search size={13} className="text-text-tertiary shrink-0" aria-hidden="true" />
        <input
          type="text"
          placeholder="Search nodes, files\u2026"
          value={filters.searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-transparent text-xs font-mono text-text-primary placeholder-text-tertiary outline-none w-full"
          aria-label="Search nodes and files"
        />
      </div>

      <div className="flex items-center gap-1 ml-auto">
        <ToolbarBtn
          icon={<Filter size={14} />}
          label="Filters"
          active={panel.filterPanelOpen}
          onClick={toggleFilterPanel}
        />
        <ToolbarBtn
          icon={<Map size={14} />}
          label="Minimap"
          active={panel.miniMapVisible}
          onClick={toggleMiniMap}
        />
        <ToolbarBtn
          icon={<Sidebar size={14} />}
          label="Panel"
          active={panel.sidebarOpen}
          onClick={toggleSidebar}
        />
        <div className="w-px h-5 bg-border-subtle mx-1" />
        <ToolbarBtn icon={<RotateCcw size={14} />} label="Reset view" onClick={onResetView ?? (() => {})} />
        <ToolbarBtn icon={<Download size={14} />} label="Export" onClick={handleExport} />
        <ToolbarBtn icon={<Share2 size={14} />} label="Share" onClick={handleShare} />
      </div>
    </div>
  )
}

function ToolbarBtn({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode
  label: string
  active?: boolean
  onClick: () => void
}) {
  return (
    <button
      title={label}
      aria-label={label}
      onClick={onClick}
      className={clsx(
        'flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-mono transition-all',
        active
          ? 'bg-accent-blue/15 text-accent-blue border border-accent-blue/30'
          : 'text-text-secondary hover:text-text-primary hover:bg-bg-overlay border border-transparent',
      )}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  )
}
