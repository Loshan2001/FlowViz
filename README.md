# FlowViz — Frontend

React + TypeScript frontend for the FlowViz codebase analysis platform.

## Tech Stack

| Layer | Library |
|---|---|
| Framework | React 18 + TypeScript |
| Build | Vite 5 |
| Routing | React Router v6 |
| Graph viz | @xyflow/react (React Flow v12) |
| Data fetching | TanStack Query v5 |
| Global state | Zustand |
| Styling | Tailwind CSS v3 |
| HTTP client | Axios |
| File upload | react-dropzone |
| Toasts | react-hot-toast |

## Project Structure

```
src/
├── api/
│   └── client.ts          # Axios instance + all API calls
├── components/
│   ├── graph/
│   │   ├── GraphNode.tsx       # Custom react-flow node
│   │   ├── GraphToolbar.tsx    # Search + view controls
│   │   ├── FilterPanel.tsx     # Node type / status filters
│   │   ├── StatsBar.tsx        # Analysis summary bar
│   │   └── NodeDetailPanel.tsx # Selected node inspector
│   ├── layout/
│   │   └── AppSidebar.tsx      # Icon nav sidebar
│   └── ui/
│       └── index.tsx           # Button, Badge, Card, Spinner, EmptyState
├── hooks/
│   ├── useFlowGraph.ts    # Converts AnalysisResult → react-flow nodes/edges
│   └── useJobPoller.ts    # Polls /api/analysis/jobs/:id every 2s
├── pages/
│   ├── DashboardPage.tsx
│   ├── ProjectsPage.tsx
│   ├── UploadPage.tsx
│   ├── GraphViewerPage.tsx
│   └── SettingsPage.tsx
├── store/
│   └── appStore.ts        # Zustand: selected node, filters, panel state
├── types/
│   └── index.ts           # All TypeScript types
└── utils/
    └── mockData.ts        # Mock analysis + projects for dev
```

## Getting Started

```bash
npm install
npm run dev        # starts on http://localhost:5173
```

The dev server proxies `/api/*` to `http://localhost:8080` (Spring Boot).

## Connecting to the Backend

All API calls live in `src/api/client.ts`. The base URL is `/api` — the Vite proxy handles routing to Spring Boot in development. In production, configure your reverse proxy (nginx/Caddy) to route `/api` to the Spring Boot service.

### Expected Spring Boot endpoints

```
POST /api/analysis/upload          → multipart zip upload → AnalysisJob
POST /api/analysis/github          → { repoUrl } → AnalysisJob
GET  /api/analysis/jobs/:jobId     → AnalysisJob (poll status)
GET  /api/analysis/:analysisId     → AnalysisResult
POST /api/analysis/rerun/:projectId → AnalysisJob
GET  /api/projects                 → Project[]
GET  /api/projects/:id             → Project
GET  /api/auth/github              → OAuth redirect
POST /api/auth/logout              → void
```

## Swapping Mock Data for Real API

The `GraphViewerPage` and `DashboardPage` currently use `mockData.ts`. To connect to real data:

1. Remove the `useEffect` that calls `setCurrentAnalysis(mockAnalysis)` in `GraphViewerPage`
2. Add a `useQuery` call using `getAnalysisResult(projectId)` from `src/api/client.ts`
3. Replace `mockProjects` in `DashboardPage` and `ProjectsPage` with a `useQuery` on `getProjects()`

## Environment Variables

```env
VITE_API_BASE_URL=http://localhost:8080   # optional override for the proxy target
```
