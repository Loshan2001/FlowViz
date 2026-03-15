import clsx from 'clsx'
import { useAppStore } from '@/store/appStore'
import { NODE_TYPE_LABELS } from '@/constants/colors'

export function FilterPanel() {
  const { filters, toggleNodeType, toggleShowErrors, toggleShowWarnings, resetFilters } = useAppStore()

  return (
    <div className="border-b border-border-subtle bg-bg-surface px-4 py-3">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-mono uppercase tracking-widest text-text-tertiary">Filters</span>
        <button
          onClick={resetFilters}
          className="text-[10px] font-mono text-text-tertiary hover:text-accent-blue transition-colors"
          aria-label="Reset all filters"
        >
          reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Node type filters">
        {/* Node type toggles */}
        {NODE_TYPE_LABELS.map((t) => {
          const active = filters.nodeTypes.includes(t.value)
          return (
            <button
              key={t.value}
              onClick={() => toggleNodeType(t.value)}
              aria-pressed={active}
              className={clsx(
                'flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono border transition-all',
                active ? 'border-transparent' : 'border-border-subtle text-text-tertiary bg-transparent',
              )}
              style={active ? { background: `${t.color}18`, color: t.color, borderColor: `${t.color}40` } : {}}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: active ? t.color : '#4e5768' }}
                aria-hidden="true"
              />
              {t.label}
            </button>
          )
        })}

        <div className="w-px h-5 bg-border-subtle self-center mx-1" aria-hidden="true" />

        {/* Error / warning toggles */}
        <button
          onClick={toggleShowErrors}
          aria-pressed={filters.showErrors}
          className={clsx(
            'flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono border transition-all',
            filters.showErrors
              ? 'bg-accent-red/10 text-accent-red border-accent-red/30'
              : 'border-border-subtle text-text-tertiary',
          )}
        >
          <span className={clsx('w-1.5 h-1.5 rounded-full', filters.showErrors ? 'bg-accent-red' : 'bg-text-tertiary')} aria-hidden="true" />
          Errors
        </button>
        <button
          onClick={toggleShowWarnings}
          aria-pressed={filters.showWarnings}
          className={clsx(
            'flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono border transition-all',
            filters.showWarnings
              ? 'bg-accent-amber/10 text-accent-amber border-accent-amber/30'
              : 'border-border-subtle text-text-tertiary',
          )}
        >
          <span className={clsx('w-1.5 h-1.5 rounded-full', filters.showWarnings ? 'bg-accent-amber' : 'bg-text-tertiary')} aria-hidden="true" />
          Warnings
        </button>
      </div>
    </div>
  )
}
