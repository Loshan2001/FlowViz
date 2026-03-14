import { GitBranch, Boxes, AlertCircle, AlertTriangle, Clock, RefreshCw } from 'lucide-react'
import type { AnalysisResult } from '@/types'

interface StatsBarProps {
  analysis: AnalysisResult
  onRerun?: () => void
}

export function StatsBar({ analysis, onRerun }: StatsBarProps) {
  return (
    <div className="flex items-center gap-0 border-b border-border-subtle bg-bg-surface overflow-x-auto">
      <StatItem
        icon={<Boxes size={13} className="text-accent-blue" />}
        label="nodes"
        value={analysis.totalNodes.toString()}
      />
      <Divider />
      <StatItem
        icon={<GitBranch size={13} className="text-text-tertiary" />}
        label="edges"
        value={analysis.totalEdges.toString()}
      />
      <Divider />
      <StatItem
        icon={<AlertCircle size={13} className="text-accent-red" />}
        label="errors"
        value={analysis.errorCount.toString()}
        valueClass={analysis.errorCount > 0 ? 'text-accent-red' : undefined}
      />
      <Divider />
      <StatItem
        icon={<AlertTriangle size={13} className="text-accent-amber" />}
        label="warnings"
        value={analysis.warningCount.toString()}
        valueClass={analysis.warningCount > 0 ? 'text-accent-amber' : undefined}
      />
      <Divider />
      <StatItem
        icon={<Clock size={13} className="text-text-tertiary" />}
        label="analyzed"
        value={new Date(analysis.analyzedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      />
      {analysis.commitSha && (
        <>
          <Divider />
          <div className="px-4 py-2 flex items-center gap-1.5">
            <span className="text-[10px] font-mono text-text-tertiary">commit</span>
            <span className="text-[10px] font-mono text-accent-green bg-accent-green/10 px-1.5 py-0.5 rounded">
              {analysis.commitSha}
            </span>
          </div>
        </>
      )}
      <div className="ml-auto px-3 py-2 flex items-center gap-2">
        {analysis.languages.map((lang) => (
          <span
            key={lang}
            className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-bg-overlay border border-border-subtle text-text-secondary"
          >
            {lang}
          </span>
        ))}
        {onRerun && (
          <button
            onClick={onRerun}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono text-text-secondary hover:text-text-primary hover:bg-bg-overlay border border-transparent hover:border-border-subtle transition-all"
          >
            <RefreshCw size={12} />
            Re-run
          </button>
        )}
      </div>
    </div>
  )
}

function StatItem({ icon, label, value, valueClass }: {
  icon: React.ReactNode
  label: string
  value: string
  valueClass?: string
}) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 shrink-0">
      {icon}
      <span className="text-[10px] font-mono text-text-tertiary">{label}</span>
      <span className={`text-xs font-mono font-medium text-text-primary ${valueClass ?? ''}`}>{value}</span>
    </div>
  )
}

function Divider() {
  return <div className="w-px h-5 bg-border-subtle shrink-0" />
}
