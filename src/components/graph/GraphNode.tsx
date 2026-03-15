import { memo } from 'react'
import { Handle, Position, type NodeProps } from '@xyflow/react'
import { AlertCircle, AlertTriangle } from 'lucide-react'
import clsx from 'clsx'

const TYPE_LABELS: Record<string, string> = {
  module: 'MOD',
  service: 'SVC',
  controller: 'CTL',
  function: 'FN',
  api: 'API',
  screen: 'SCR',
  util: 'UTL',
}

interface NodeData {
  label: string
  nodeType: string
  status: string
  filePath: string
  language: string
  errorMessage?: string
  color: string
}

function GraphNodeComponent({ data, selected }: NodeProps) {
  const d = data as unknown as NodeData
  const isError = d.status === 'error'
  const isWarning = d.status === 'warning'

  return (
    <div
      className={clsx(
        'relative rounded-lg border transition-all duration-150 cursor-pointer select-none',
        'bg-bg-surface',
        isError && 'node-error',
        isWarning && 'node-warning',
        !isError && !isWarning && 'border-border-default',
        selected && 'node-selected',
      )}
      style={{ width: 180, minHeight: 60 }}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2 !h-2 !bg-border-strong !border-0"
      />

      <div className="px-3 py-2.5">
        <div className="flex items-center gap-2 mb-1">
          <span
            className="text-[9px] font-mono font-medium px-1.5 py-0.5 rounded"
            style={{ background: `${d.color}20`, color: d.color }}
          >
            {TYPE_LABELS[d.nodeType] ?? d.nodeType.toUpperCase()}
          </span>
          {isError && <AlertCircle size={12} className="text-accent-red ml-auto shrink-0" />}
          {isWarning && <AlertTriangle size={12} className="text-accent-amber ml-auto shrink-0" />}
        </div>

        <div className="font-mono text-[12px] font-medium text-text-primary leading-tight truncate">
          {d.label}
        </div>

        <div className="font-mono text-[10px] text-text-tertiary mt-0.5 truncate">
          {d.filePath.split('/').pop()}
        </div>
      </div>

      {(isError || isWarning) && d.errorMessage && (
        <div
          className={clsx(
            'px-3 py-1.5 border-t text-[10px] font-mono leading-tight rounded-b-lg',
            isError
              ? 'border-accent-red/20 bg-accent-red/5 text-accent-red'
              : 'border-accent-amber/20 bg-accent-amber/5 text-accent-amber',
          )}
        >
          {d.errorMessage.length > 60 ? d.errorMessage.slice(0, 60) + '…' : d.errorMessage}
        </div>
      )}

      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2 !h-2 !bg-border-strong !border-0"
      />
    </div>
  )
}

export const GraphNode = memo(GraphNodeComponent)
