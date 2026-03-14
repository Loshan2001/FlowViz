// ─── Analysis Types ───────────────────────────────────────────────────────────

export type NodeType = 'module' | 'service' | 'controller' | 'function' | 'api' | 'screen' | 'util'
export type EdgeType = 'calls' | 'imports' | 'extends' | 'implements' | 'uses'
export type NodeStatus = 'ok' | 'error' | 'warning' | 'missing'
export type AnalysisStatus = 'pending' | 'analyzing' | 'completed' | 'failed'

export interface GraphNode {
  id: string
  name: string
  type: NodeType
  filePath: string
  lineStart: number
  lineEnd: number
  status: NodeStatus
  errorMessage?: string
  calledBy: string[]
  calls: string[]
  language: string
}

export interface GraphEdge {
  id: string
  source: string
  target: string
  type: EdgeType
  isBroken: boolean
}

export interface AnalysisResult {
  id: string
  projectName: string
  repoUrl?: string
  totalNodes: number
  totalEdges: number
  errorCount: number
  warningCount: number
  languages: string[]
  nodes: GraphNode[]
  edges: GraphEdge[]
  analyzedAt: string
  commitSha?: string
}

export interface AnalysisJob {
  jobId: string
  status: AnalysisStatus
  progress: number
  message: string
  result?: AnalysisResult
  createdAt: string
}

// ─── Project Types ────────────────────────────────────────────────────────────

export interface Project {
  id: string
  name: string
  repoUrl?: string
  language: string[]
  lastAnalysis?: string
  status: 'idle' | 'analyzing' | 'ready' | 'error'
  nodeCount: number
  errorCount: number
}

// ─── UI Types ─────────────────────────────────────────────────────────────────

export interface FilterState {
  nodeTypes: NodeType[]
  showErrors: boolean
  showWarnings: boolean
  searchQuery: string
}

export interface PanelState {
  selectedNodeId: string | null
  sidebarOpen: boolean
  miniMapVisible: boolean
  filterPanelOpen: boolean
}
