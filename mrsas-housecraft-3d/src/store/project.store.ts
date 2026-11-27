import { create } from 'zustand';
import { Project, Storey, Wall, Opening } from '../model';
import {
  HistoryState,
  createInitialHistory,
  pushHistory,
  startTransaction,
  commitTransaction,
  undoHistory,
  redoHistory,
} from './history.middleware';

export const createDefaultProject = (): Project => ({
  id: 'proj-default-1',
  name: 'Modern Eco Villa',
  units: 'metric',
  storeys: [
    {
      id: 'storey-default',
      level: 0,
      name: 'Ground Floor',
      height: 2.7,
      elevation: 0,
      walls: [],
      openings: [],
      rooms: [],
      objects: [],
    },
  ],
  terrain: {
    size: [60, 60],
    resolution: 128,
    heightmap: new Array(128 * 128).fill(0),
  },
  landscape: [],
  settings: {
    sunTime: 14,
    date: '2026-06-21',
    season: 'summer',
    renderQuality: 'high',
    showShadows: true,
    showGrid: true,
    snapToGrid: true,
    showDimensions: true,
    gridSize: 0.5,
  },
});

interface ProjectStoreState {
  project: Project;
  history: HistoryState;
  isDirty: boolean;
  lastSavedAt: Date | null;

  // Actions
  setProject: (project: Project) => void;
  setProjectName: (name: string) => void;
  addStorey: (name?: string) => void;
  addWall: (storeyId: string, wall: Wall) => void;
  updateWall: (storeyId: string, wallId: string, updates: Partial<Wall>) => void;
  removeWall: (storeyId: string, wallId: string) => void;
  addOpening: (storeyId: string, opening: Opening) => void;
  updateOpening: (storeyId: string, openingId: string, updates: Partial<Opening>) => void;
  removeOpening: (storeyId: string, openingId: string) => void;

  // Transaction controls for drags / continuous strokes
  beginDrag: () => void;
  endDrag: () => void;

  // History Actions
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
}

export const useProjectStore = create<ProjectStoreState>((set, get) => ({
  project: createDefaultProject(),
  history: createInitialHistory(200),
  isDirty: false,
  lastSavedAt: null,

  setProject: (project) => set({ project, isDirty: false, lastSavedAt: new Date() }),

  setProjectName: (name) => {
    const { project, history } = get();
    const updated: Project = { ...project, name };
    set({
      project: updated,
      history: pushHistory(history, project, updated),
      isDirty: true,
    });
  },

  addStorey: (name) => {
    const { project, history } = get();
    const level = project.storeys.length;
    const newStorey: Storey = {
      id: `storey-${Date.now()}`,
      level,
      name: name || (level === 0 ? 'Ground Floor' : `Level ${level}`),
      height: 2.7,
      elevation: level * 2.7,
      walls: [],
      openings: [],
      rooms: [],
      objects: [],
    };
    const updated: Project = {
      ...project,
      storeys: [...project.storeys, newStorey],
    };
    set({
      project: updated,
      history: pushHistory(history, project, updated),
      isDirty: true,
    });
  },

  addWall: (storeyId, wall) => {
    const { project, history } = get();
    const updatedStoreys = project.storeys.map((s) => {
      if (s.id !== storeyId) return s;
      return { ...s, walls: [...s.walls, wall] };
    });
    const updated: Project = { ...project, storeys: updatedStoreys };
    set({
      project: updated,
      history: pushHistory(history, project, updated),
      isDirty: true,
    });
  },

  updateWall: (storeyId, wallId, updates) => {
    const { project, history } = get();
    const updatedStoreys = project.storeys.map((s) => {
      if (s.id !== storeyId) return s;
      return {
        ...s,
        walls: s.walls.map((w) => (w.id === wallId ? { ...w, ...updates } : w)),
      };
    });
    const updated: Project = { ...project, storeys: updatedStoreys };
    set({
      project: updated,
      history: pushHistory(history, project, updated),
      isDirty: true,
    });
  },

  removeWall: (storeyId, wallId) => {
    const { project, history } = get();
    const updatedStoreys = project.storeys.map((s) => {
      if (s.id !== storeyId) return s;
      return {
        ...s,
        walls: s.walls.filter((w) => w.id !== wallId),
        openings: s.openings.filter((o) => o.wallId !== wallId),
      };
    });
    const updated: Project = { ...project, storeys: updatedStoreys };
    set({
      project: updated,
      history: pushHistory(history, project, updated),
      isDirty: true,
    });
  },

  addOpening: (storeyId, opening) => {
    const { project, history } = get();
    const updatedStoreys = project.storeys.map((s) => {
      if (s.id !== storeyId) return s;
      return { ...s, openings: [...s.openings, opening] };
    });
    const updated: Project = { ...project, storeys: updatedStoreys };
    set({
      project: updated,
      history: pushHistory(history, project, updated),
      isDirty: true,
    });
  },

  updateOpening: (storeyId, openingId, updates) => {
    const { project, history } = get();
    const updatedStoreys = project.storeys.map((s) => {
      if (s.id !== storeyId) return s;
      return {
        ...s,
        openings: s.openings.map((o) => (o.id === openingId ? { ...o, ...updates } : o)),
      };
    });
    const updated: Project = { ...project, storeys: updatedStoreys };
    set({
      project: updated,
      history: pushHistory(history, project, updated),
      isDirty: true,
    });
  },

  removeOpening: (storeyId, openingId) => {
    const { project, history } = get();
    const updatedStoreys = project.storeys.map((s) => {
      if (s.id !== storeyId) return s;
      return {
        ...s,
        openings: s.openings.filter((o) => o.id !== openingId),
      };
    });
    const updated: Project = { ...project, storeys: updatedStoreys };
    set({
      project: updated,
      history: pushHistory(history, project, updated),
      isDirty: true,
    });
  },

  beginDrag: () => {
    const { history, project } = get();
    set({ history: startTransaction(history, project) });
  },

  endDrag: () => {
    const { history, project } = get();
    const result = commitTransaction(history, project);
    set({ history: result.history, isDirty: result.shouldSave || get().isDirty });
  },

  undo: () => {
    const { history, project } = get();
    const result = undoHistory(history, project);
    if (result) {
      set({ project: result.previous, history: result.history, isDirty: true });
    }
  },

  redo: () => {
    const { history, project } = get();
    const result = redoHistory(history, project);
    if (result) {
      set({ project: result.next, history: result.history, isDirty: true });
    }
  },

  canUndo: () => get().history.past.length > 0,
  canRedo: () => get().history.future.length > 0,
}));
