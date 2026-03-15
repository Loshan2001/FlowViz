import { useCallback, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  useReactFlow,
  ReactFlowProvider,
  type NodeMouseHandler,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { AlertCircle } from 'lucide-react'
import { getAnalysisResult } from '@/api/client'
import { useAppStore } from '@/store/appStore'
import { useFlowGraph } from '@/hooks/useFlowGraph'
import { GraphNode } from '@/components/graph/GraphNode'
import { GraphToolbar } from '@/components/graph/GraphToolbar'
import { FilterPanel } from '@/components/graph/FilterPanel'
import { StatsBar } from '@/components/graph/StatsBar'
import { NodeDetailPanel } from '@/components/graph/NodeDetailPanel'
import { Spinner, EmptyState, Button } from '@/components/ui'
import { Skeleton } from '@/components/ui/Skeleton'

const nodeTypes = { graphNode: GraphNode }

function GraphViewerContent() {
  const { projectId } = useParams<{ projectId: string }>()
  const { panel, filters, setSelectedNode, setCurrentAnalysis } = useAppStore()
  const { fitView } = useReactFlow()

  const { data: analysis, isLoading, isError, refetch } = useQuery({
    queryKey: ['analysis', projectId],
    queryFn: () => getAnalysisResult(projectId!),
    enabled: !!projectId,
  })

  // Sync analysis to store
  useEffect(() => {
    if (analysis) setCurrentAnalysis(analysis)
  }, [analysis, setCurrentAnalysis])

  const { nodes: initialNodes, edges: initialEdges } = useFlowGraph(analysis ?? null, filters)

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, , onEdgesChange] = useEdgesState(initialEdges)

  // Sync filter changes into flow
  useEffect(() => {
    setNodes(initialNodes)
  }, [initialNodes, setNodes])

  // Highlight selected node
  useEffect(() => {
    setNodes((nds) =>
      nds.map((n) => ({
        ...n,
        selected: n.id === panel.selectedNodeId,
      })),
    )
  }, [panel.selectedNodeId, setNodes])

  const onNodeClick: NodeMouseHandler = useCallback(
    (_e, node) => setSelectedNode(node.id),
    [setSelectedNode],
  )

  const onPaneClick = useCallback(() => setSelectedNode(null), [setSelectedNode])

  const handleResetView = useCallback(() => {
    fitView({ padding: 0.15, duration: 300 })
  }, [fitView])

  const selectedNode = analysis?.nodes.find((n) => n.id === panel.selectedNodeId) ?? null

  if (isLoading) {
    return (
      <div className="flex flex-col h-full overflow-hidden">
        <div className="flex items-center gap-4 px-4 py-3 border-b border-border-subtle bg-bg-surface">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-4 w-20" />
          ))}
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Spinner size={32} />
            <p className="font-mono text-sm text-text-tertiary mt-4">Loading analysis\u2026</p>
          </div>
        </div>
      </div>
    )
  }

  if (isError || !analysis) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <EmptyState
          icon={<AlertCircle size={36} />}
          title="Failed to load analysis"
          description="Could not load the analysis for this project."
          action={<Button variant="primary" onClick={() => refetch()}>Retry</Button>}
        />
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <StatsBar analysis={analysis} />
      <GraphToolbar onResetView={handleResetView} />
      {panel.filterPanelOpen && <FilterPanel />}

      <div className="flex flex-1 overflow-hidden">
        {/* Flow canvas */}
        <div className="flex-1 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={{ padding: 0.15 }}
            minZoom={0.2}
            maxZoom={2}
            proOptions={{ hideAttribution: true }}
          >
            <Background
              variant={BackgroundVariant.Dots}
              gap={24}
              size={1}
              color="rgba(255,255,255,0.06)"
            />
            <Controls showInteractive={false} />
            {panel.miniMapVisible && (
              <MiniMap
                nodeColor={(n) => {
                  const d = n.data as { status?: string; color?: string }
                  if (d.status === 'error') return 'rgba(245,67,61,0.7)'
                  if (d.status === 'warning') return 'rgba(245,166,35,0.7)'
                  return d.color ?? '#3b8ef3'
                }}
                maskColor="rgba(8,10,13,0.7)"
                position="bottom-left"
              />
            )}
          </ReactFlow>

          {/* Floating legend */}
          <div className="absolute bottom-4 right-4 bg-bg-surface/90 backdrop-blur border border-border-subtle rounded-lg px-3 py-2 flex items-center gap-4">
            <LegendItem color="rgba(255,255,255,0.12)" label="call" />
            <LegendItem color="rgba(245,67,61,0.5)" label="broken" dashed />
          </div>
        </div>

        {/* Detail sidebar */}
        {panel.sidebarOpen && (
          <div className="w-72 border-l border-border-subtle bg-bg-surface flex flex-col shrink-0 hidden md:flex">
            <NodeDetailPanel node={selectedNode} allNodes={analysis.nodes} />
          </div>
        )}
      </div>
    </div>
  )
}

export function GraphViewerPage() {
  return (
    <ReactFlowProvider>
      <GraphViewerContent />
    </ReactFlowProvider>
  )
}

function LegendItem({ color, label, dashed }: { color: string; label: string; dashed?: boolean }) {
  return (
    <div className="flex items-center gap-1.5">
      <svg width="20" height="8" aria-hidden="true">
        <line
          x1="0" y1="4" x2="20" y2="4"
          stroke={color}
          strokeWidth="1.5"
          strokeDasharray={dashed ? '4 2' : undefined}
        />
      </svg>
      <span className="text-[10px] font-mono text-text-tertiary">{label}</span>
    </div>
  )
}
