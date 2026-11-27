import { create } from 'zustand';

export type ToolType =
  | 'select'
  | 'wall'
  | 'door'
  | 'window'
  | 'room'
  | 'roof'
  | 'landscape'
  | 'objects'
  | 'measure';

export type LandscapeSubTool =
  | 'terrain'
  | 'lawn'
  | 'path'
  | 'driveway'
  | 'water'
  | 'fence'
  | 'plants'
  | 'beds';

export type ViewMode = 'split' | '2d' | '3d' | 'walk';
export type RightPanelTab = 'properties' | 'materials' | 'library' | 'layers';

export interface SelectionState {
  type: 'none' | 'wall' | 'opening' | 'room' | 'roof' | 'landscape' | 'object';
  id?: string;
}

interface EditorState {
  activeTool: ToolType;
  landscapeSubTool: LandscapeSubTool;
  viewMode: ViewMode;
  splitRatio: number; // 0 to 1, default 0.5
  rightPanelOpen: boolean;
  rightPanelWidth: number;
  rightPanelTab: RightPanelTab;
  activeStoreyId: string;
  theme: 'light' | 'dark';
  selection: SelectionState;
  statusHint: string;
  zoom2D: number;

  // Actions
  setActiveTool: (tool: ToolType) => void;
  setLandscapeSubTool: (subTool: LandscapeSubTool) => void;
  setViewMode: (mode: ViewMode) => void;
  setSplitRatio: (ratio: number) => void;
  setRightPanelOpen: (open: boolean) => void;
  setRightPanelWidth: (width: number) => void;
  setRightPanelTab: (tab: RightPanelTab) => void;
  setActiveStoreyId: (id: string) => void;
  toggleTheme: () => void;
  setSelection: (selection: SelectionState) => void;
  setStatusHint: (hint: string) => void;
  setZoom2D: (zoom: number) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  activeTool: 'select',
  landscapeSubTool: 'terrain',
  viewMode: 'split',
  splitRatio: 0.5,
  rightPanelOpen: true,
  rightPanelWidth: 320,
  rightPanelTab: 'properties',
  activeStoreyId: 'storey-default',
  theme: 'light',
  selection: { type: 'none' },
  statusHint: 'Click to select or drag elements. Use 1, 2, 3, 4 to switch view modes.',
  zoom2D: 100,

  setActiveTool: (tool) => {
    let hint = '';
    switch (tool) {
      case 'select':
        hint = 'Click to select. Drag to move. Box select supported.';
        break;
      case 'wall':
        hint = 'Click to start wall segment. Hold Shift for 15° angles. Press Esc to finish.';
        break;
      case 'door':
        hint = 'Hover over a wall to preview placement, click to place.';
        break;
      case 'window':
        hint = 'Hover over a wall to preview placement, click to place.';
        break;
      case 'room':
        hint = 'Select closed wall loops to customize room name and floor material.';
        break;
      case 'roof':
        hint = 'Pick a storey to generate or customize its roof style.';
        break;
      case 'landscape':
        hint = 'Select a landscape sub-tool to shape the grounds.';
        break;
      case 'objects':
        hint = 'Drag objects from the library panel onto the plan or 3D view.';
        break;
      case 'measure':
        hint = 'Click two points to measure distance.';
        break;
    }
    set({ activeTool: tool, statusHint: hint });
  },
  setLandscapeSubTool: (subTool) => set({ landscapeSubTool: subTool }),
  setViewMode: (mode) => set({ viewMode: mode }),
  setSplitRatio: (ratio) => set({ splitRatio: Math.max(0.15, Math.min(0.85, ratio)) }),
  setRightPanelOpen: (open) => set({ rightPanelOpen: open }),
  setRightPanelWidth: (width) => set({ rightPanelWidth: Math.max(280, Math.min(420, width)) }),
  setRightPanelTab: (tab) => set({ rightPanelTab: tab, rightPanelOpen: true }),
  setActiveStoreyId: (id) => set({ activeStoreyId: id }),
  toggleTheme: () =>
    set((state) => {
      const next = state.theme === 'light' ? 'dark' : 'light';
      if (typeof document !== 'undefined') {
        if (next === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }
      return { theme: next };
    }),
  setSelection: (selection) => set({ selection }),
  setStatusHint: (hint) => set({ statusHint: hint }),
  setZoom2D: (zoom) => set({ zoom2D: Math.max(10, Math.min(500, zoom)) }),
}));
