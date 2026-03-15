import type { NodeType } from '@/types'

export const NODE_TYPE_COLORS: Record<NodeType, string> = {
  module: '#3b8ef3',
  service: '#22d3a5',
  controller: '#a78bfa',
  function: '#8892a4',
  api: '#f5a623',
  screen: '#ec4899',
  util: '#6b7280',
}

export const NODE_TYPE_LABELS: { value: NodeType; label: string; color: string }[] = [
  { value: 'module', label: 'Module', color: NODE_TYPE_COLORS.module },
  { value: 'service', label: 'Service', color: NODE_TYPE_COLORS.service },
  { value: 'controller', label: 'Controller', color: NODE_TYPE_COLORS.controller },
  { value: 'function', label: 'Function', color: NODE_TYPE_COLORS.function },
  { value: 'api', label: 'API', color: NODE_TYPE_COLORS.api },
  { value: 'screen', label: 'Screen', color: NODE_TYPE_COLORS.screen },
  { value: 'util', label: 'Util', color: NODE_TYPE_COLORS.util },
]
