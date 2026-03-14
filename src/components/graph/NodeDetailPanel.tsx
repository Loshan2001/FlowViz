import { X, FileCode, AlertCircle, AlertTriangle, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react'
import clsx from 'clsx'
import { useAppStore } from '@/store/appStore'
import type { GraphNode } from '@/types'

interface NodeDetailPanelProps {
  node: GraphNode | null
  allNodes: GraphNode[]
}

export function NodeDetailPanel({ node, allNodes }: NodeDetailPanelProps) {
  const { setSelectedNode } = useAppStore()

  if (!node) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center text-text-tertiary">
          <FileCode size={32} className="mx-auto mb-3 opacity-40" />
          <p className="text-sm font-mono">Select a node to inspect</p>
        </div>
      </div>
    )
  }

  const callerNodes = allNodes.filter((n) => node.calledBy.includes(n.id))
  const calleeNodes = allNodes.filter((n) => node.calls.includes(n.id))

  const statusIcon = {
    ok: <CheckCircle size={14} className="text-accent-green" />,
    error: <AlertCircle size={14} className="text-accent-red" />,
    warning: <AlertTriangle size={14} className="text-accent-amber" />,
    missing: <AlertCircle size={14} className="text-text-tertiary" />,
  }[node.status]

  const statusColor = {
    ok: 'text-accent-green',
    error: 'text-accent-red',
    warning: 'text-accent-amber',
    missing: 'text-text-tertiary',
  }[node.status]

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-start gap-3 p-4 border-b border-border-subtle">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {statusIcon}
            <span className={clsx('text-xs font-mono uppercase', statusColor)}>{node.status}</span>
          </div>
          <h3 className="font-mono font-medium text-text-primary text-sm truncate">{node.name}</h3>
          <p className="font-mono text-xs text-text-tertiary mt-0.5 truncate">{node.filePath}</p>
        </div>
        <button
          onClick={() => setSelectedNode(null)}
          className="shrink-0 p-1 rounded hover:bg-bg-overlay text-text-tertiary hover:text-text-primary transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* Error message */}
        {node.errorMessage && (
          <div className={clsx(
            'rounded-lg p-3 text-xs font-mono leading-relaxed border',
            node.status === 'error'
              ? 'bg-accent-red/8 border-accent-red/20 text-accent-red'
              : 'bg-accent-amber/8 border-accent-amber/20 text-accent-amber',
          )}>
            {node.errorMessage}
          </div>
        )}

        {/* Metadata */}
        <div className="space-y-2">
          <Label>Details</Label>
          <Row label="Type" value={node.type} />
          <Row label="Language" value={node.language} />
          <Row label="Lines" value={`${node.lineStart}–${node.lineEnd}`} />
          <Row label="File" value={node.filePath.split('/').pop() ?? node.filePath} />
        </div>

        {/* Called by */}
        {callerNodes.length > 0 && (
          <div className="space-y-2">
            <Label>Called by ({callerNodes.length})</Label>
            {callerNodes.map((n) => (
              <NodeLink key={n.id} node={n} icon={<ArrowLeft size={11} />} onClick={() => setSelectedNode(n.id)} />
            ))}
          </div>
        )}

        {/* Calls */}
        {calleeNodes.length > 0 && (
          <div className="space-y-2">
            <Label>Calls ({calleeNodes.length})</Label>
            {calleeNodes.map((n) => (
              <NodeLink key={n.id} node={n} icon={<ArrowRight size={11} />} onClick={() => setSelectedNode(n.id)} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-[10px] font-mono uppercase tracking-widest text-text-tertiary">{children}</p>
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs font-mono text-text-tertiary">{label}</span>
      <span className="text-xs font-mono text-text-primary">{value}</span>
    </div>
  )
}

function NodeLink({ node, icon, onClick }: { node: GraphNode; icon: React.ReactNode; onClick: () => void }) {
  const statusDot = {
    ok: 'bg-accent-green',
    error: 'bg-accent-red',
    warning: 'bg-accent-amber',
    missing: 'bg-text-tertiary',
  }[node.status]

  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-2 px-2.5 py-2 rounded-md bg-bg-elevated hover:bg-bg-overlay border border-border-subtle hover:border-border-default transition-all text-left group"
    >
      <span className={clsx('w-1.5 h-1.5 rounded-full shrink-0', statusDot)} />
      <span className="text-xs font-mono text-text-secondary group-hover:text-text-primary truncate flex-1">{node.name}</span>
      <span className="text-text-tertiary shrink-0">{icon}</span>
    </button>
  )
}
