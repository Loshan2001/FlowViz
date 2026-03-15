import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { FilterState, PanelState, AnalysisResult } from '@/types'

interface AppStore {
  // Analysis
  currentAnalysis: AnalysisResult | null
  setCurrentAnalysis: (analysis: AnalysisResult | null) => void

  // Panel state
  panel: PanelState
  setSelectedNode: (id: string | null) => void
  toggleSidebar: () => void
  toggleMiniMap: () => void
  toggleFilterPanel: () => void

  // Filters
  filters: FilterState
  setSearchQuery: (q: string) => void
  toggleNodeType: (type: FilterState['nodeTypes'][number]) => void
  toggleShowErrors: () => void
  toggleShowWarnings: () => void
  resetFilters: () => void
}

const defaultFilters: FilterState = {
  nodeTypes: ['module', 'service', 'controller', 'function', 'api', 'screen', 'util'],
  showErrors: true,
  showWarnings: true,
  searchQuery: '',
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      currentAnalysis: null,
      setCurrentAnalysis: (analysis) => set({ currentAnalysis: analysis }),

      panel: {
        selectedNodeId: null,
        sidebarOpen: true,
        miniMapVisible: true,
        filterPanelOpen: false,
      },

      setSelectedNode: (id) =>
        set((s) => ({ panel: { ...s.panel, selectedNodeId: id } })),

      toggleSidebar: () =>
        set((s) => ({ panel: { ...s.panel, sidebarOpen: !s.panel.sidebarOpen } })),

      toggleMiniMap: () =>
        set((s) => ({ panel: { ...s.panel, miniMapVisible: !s.panel.miniMapVisible } })),

      toggleFilterPanel: () =>
        set((s) => ({ panel: { ...s.panel, filterPanelOpen: !s.panel.filterPanelOpen } })),

      filters: defaultFilters,

      setSearchQuery: (q) =>
        set((s) => ({ filters: { ...s.filters, searchQuery: q } })),

      toggleNodeType: (type) =>
        set((s) => ({
          filters: {
            ...s.filters,
            nodeTypes: s.filters.nodeTypes.includes(type)
              ? s.filters.nodeTypes.filter((t) => t !== type)
              : [...s.filters.nodeTypes, type],
          },
        })),

      toggleShowErrors: () =>
        set((s) => ({ filters: { ...s.filters, showErrors: !s.filters.showErrors } })),

      toggleShowWarnings: () =>
        set((s) => ({ filters: { ...s.filters, showWarnings: !s.filters.showWarnings } })),

      resetFilters: () => set({ filters: defaultFilters }),
    }),
    {
      name: 'flowviz-store',
      partialize: (state) => ({
        panel: {
          sidebarOpen: state.panel.sidebarOpen,
          miniMapVisible: state.panel.miniMapVisible,
          filterPanelOpen: state.panel.filterPanelOpen,
          selectedNodeId: null,
        },
        filters: {
          ...state.filters,
          searchQuery: '',
        },
      }),
    },
  ),
)
