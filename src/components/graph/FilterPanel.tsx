import clsx from 'clsx'
import { useAppStore } from '@/store/appStore'
import type { NodeType } from '@/types'

const NODE_TYPES: { value: NodeType; label: string; color: string }[] = [
  { value: 'module', label: 'Module', color: '#3b8ef3' },
  { value: 'service', label: 'Service', color: '#22d3a5' },
  { value: 'controller', label: 'Controller', color: '#a78bfa' },
  { value: 'function', label: 'Function', color: '#8892a4' },
  { value: 'api', label: 'API', color: '#f5a623' },
  { value: 'screen', label: 'Screen', color: '#ec4899' },
  { value: 'util', label: 'Util', color: '#6b7280' },
]

export function FilterPanel() {
  const { filters, toggleNodeType, toggleShowErrors, toggleShowWarnings, resetFilters } = useAppStore()

  return (
    <div className="border-b border-border-subtle bg-bg-surface px-4 py-3">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-mono uppercase tracking-widest text-text-tertiary">Filters</span>
        <button
          onClick={resetFilters}
          className="text-[10px] font-mono text-text-tertiary hover:text-accent-blue transition-colors"
        >
          reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {/* Node type toggles */}
        {NODE_TYPES.map((t) => {
          const active = filters.nodeTypes.includes(t.value)
          return (
            <button
              key={t.value}
              onClick={() => toggleNodeType(t.value)}
              className={clsx(
                'flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono border transition-all',
                active ? 'border-transparent' : 'border-border-subtle text-text-tertiary bg-transparent',
              )}
              style={active ? { background: `${t.color}18`, color: t.color, borderColor: `${t.color}40` } : {}}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: active ? t.color : '#4e5768' }}
              />
              {t.label}
            </button>
          )
        })}

        <div className="w-px h-5 bg-border-subtle self-center mx-1" />

        {/* Error / warning toggles */}
        <button
          onClick={toggleShowErrors}
          className={clsx(
            'flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono border transition-all',
            filters.showErrors
              ? 'bg-accent-red/10 text-accent-red border-accent-red/30'
              : 'border-border-subtle text-text-tertiary',
          )}
        >
          <span className={clsx('w-1.5 h-1.5 rounded-full', filters.showErrors ? 'bg-accent-red' : 'bg-text-tertiary')} />
          Errors
        </button>
        <button
          onClick={toggleShowWarnings}
          className={clsx(
            'flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono border transition-all',
            filters.showWarnings
              ? 'bg-accent-amber/10 text-accent-amber border-accent-amber/30'
              : 'border-border-subtle text-text-tertiary',
          )}
        >
          <span className={clsx('w-1.5 h-1.5 rounded-full', filters.showWarnings ? 'bg-accent-amber' : 'bg-text-tertiary')} />
          Warnings
        </button>
      </div>
    </div>
  )
}
