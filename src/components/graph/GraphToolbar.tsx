import { Search, Filter, Map, Sidebar, RotateCcw, Download, Share2 } from 'lucide-react'
import clsx from 'clsx'
import { useAppStore } from '@/store/appStore'

export function GraphToolbar() {
  const { filters, setSearchQuery, toggleMiniMap, toggleFilterPanel, toggleSidebar, panel } = useAppStore()

  return (
    <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border-subtle bg-bg-surface">
      {/* Search */}
      <div className="flex items-center gap-2 flex-1 max-w-xs bg-bg-elevated border border-border-subtle rounded-lg px-3 py-1.5 focus-within:border-border-strong transition-colors">
        <Search size={13} className="text-text-tertiary shrink-0" />
        <input
          type="text"
          placeholder="Search nodes, files…"
          value={filters.searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-transparent text-xs font-mono text-text-primary placeholder-text-tertiary outline-none w-full"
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
        <ToolbarBtn icon={<RotateCcw size={14} />} label="Reset view" onClick={() => {}} />
        <ToolbarBtn icon={<Download size={14} />} label="Export" onClick={() => {}} />
        <ToolbarBtn icon={<Share2 size={14} />} label="Share" onClick={() => {}} />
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
