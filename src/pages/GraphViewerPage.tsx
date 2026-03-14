import { useCallback, useEffect } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  type NodeMouseHandler,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { useAppStore } from '@/store/appStore'
import { useFlowGraph } from '@/hooks/useFlowGraph'
import { mockAnalysis } from '@/utils/mockData'
import { GraphNode } from '@/components/graph/GraphNode'
import { GraphToolbar } from '@/components/graph/GraphToolbar'
import { FilterPanel } from '@/components/graph/FilterPanel'
import { StatsBar } from '@/components/graph/StatsBar'
import { NodeDetailPanel } from '@/components/graph/NodeDetailPanel'

const nodeTypes = { graphNode: GraphNode }

export function GraphViewerPage() {
  const { currentAnalysis, setCurrentAnalysis, panel, filters, setSelectedNode } = useAppStore()

  // Load mock data if nothing loaded
  useEffect(() => {
    if (!currentAnalysis) setCurrentAnalysis(mockAnalysis)
  }, [currentAnalysis, setCurrentAnalysis])

  const analysis = currentAnalysis ?? mockAnalysis
  const { nodes: initialNodes, edges: initialEdges } = useFlowGraph(analysis, filters)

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

  const selectedNode = analysis.nodes.find((n) => n.id === panel.selectedNodeId) ?? null

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <StatsBar analysis={analysis} />
      <GraphToolbar />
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
          <div className="w-72 border-l border-border-subtle bg-bg-surface flex flex-col shrink-0">
            <NodeDetailPanel node={selectedNode} allNodes={analysis.nodes} />
          </div>
        )}
      </div>
    </div>
  )
}

function LegendItem({ color, label, dashed }: { color: string; label: string; dashed?: boolean }) {
  return (
    <div className="flex items-center gap-1.5">
      <svg width="20" height="8">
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
