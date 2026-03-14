import { useMemo } from 'react'
import type { Node, Edge } from '@xyflow/react'
import type { AnalysisResult, FilterState } from '@/types'

const NODE_TYPE_COLORS: Record<string, string> = {
  module: '#3b8ef3',
  service: '#22d3a5',
  controller: '#a78bfa',
  function: '#8892a4',
  api: '#f5a623',
  screen: '#ec4899',
  util: '#6b7280',
}

const LAYOUT_COLS = 5
const NODE_W = 180
const NODE_H = 60
const GAP_X = 60
const GAP_Y = 80

export function useFlowGraph(analysis: AnalysisResult | null, filters: FilterState) {
  return useMemo(() => {
    if (!analysis) return { nodes: [], edges: [] }

    const filteredNodes = analysis.nodes.filter((n) => {
      if (!filters.nodeTypes.includes(n.type)) return false
      if (!filters.showErrors && n.status === 'error') return false
      if (!filters.showWarnings && n.status === 'warning') return false
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase()
        if (!n.name.toLowerCase().includes(q) && !n.filePath.toLowerCase().includes(q)) return false
      }
      return true
    })

    const nodeIds = new Set(filteredNodes.map((n) => n.id))

    const flowNodes: Node[] = filteredNodes.map((n, i) => {
      const col = i % LAYOUT_COLS
      const row = Math.floor(i / LAYOUT_COLS)
      return {
        id: n.id,
        type: 'graphNode',
        position: { x: 60 + col * (NODE_W + GAP_X), y: 60 + row * (NODE_H + GAP_Y) },
        data: {
          label: n.name,
          nodeType: n.type,
          status: n.status,
          filePath: n.filePath,
          language: n.language,
          errorMessage: n.errorMessage,
          color: NODE_TYPE_COLORS[n.type] ?? '#6b7280',
        },
      }
    })

    const flowEdges: Edge[] = analysis.edges
      .filter((e) => nodeIds.has(e.source) && nodeIds.has(e.target))
      .map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        type: 'smoothstep',
        animated: e.isBroken,
        style: {
          stroke: e.isBroken ? 'rgba(245,67,61,0.6)' : 'rgba(255,255,255,0.12)',
          strokeDasharray: e.isBroken ? '5 3' : undefined,
          strokeWidth: 1,
        },
        markerEnd: { type: 'arrowclosed' as const, width: 12, height: 12, color: e.isBroken ? 'rgba(245,67,61,0.6)' : 'rgba(255,255,255,0.15)' },
      }))

    return { nodes: flowNodes, edges: flowEdges }
  }, [analysis, filters])
}
