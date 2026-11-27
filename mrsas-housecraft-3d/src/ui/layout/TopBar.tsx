import React from 'react';
import {
  Undo2,
  Redo2,
  Sun,
  Moon,
  Share2,
  Download,
  Plus,
  Layers,
  Home,
} from 'lucide-react';
import { useProjectStore } from '@/store/project.store';
import { useEditorStore, ViewMode } from '@/store/editor.store';

export const TopBar: React.FC = () => {
  const { project, setProjectName, undo, redo, canUndo, canRedo, addStorey } =
    useProjectStore();
  const { viewMode, setViewMode, theme, toggleTheme, activeStoreyId, setActiveStoreyId } =
    useEditorStore();

  return (
    <header className="h-[56px] bg-surface border-b border-border px-4 flex items-center justify-between z-20 flex-shrink-0 select-none">
      {/* Left: Logo & Project Name */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-white font-bold shadow-sm">
            <Home className="w-5 h-5" />
          </div>
          <span className="font-semibold text-text text-base hidden sm:inline tracking-tight">
            MrSas HouseCraft 3D
          </span>
        </div>

        <div className="h-4 w-px bg-border mx-1" />

        <input
          type="text"
          value={project.name}
          onChange={(e) => setProjectName(e.target.value)}
          aria-label="Project name"
          className="bg-transparent hover:bg-surface-2 focus:bg-surface-2 px-2 py-1 rounded text-sm font-medium text-text border border-transparent hover:border-border focus:border-accent outline-none transition-colors w-40 sm:w-56"
        />

        <span className="text-xs text-text-muted hidden md:inline ml-1">
          Saved just now
        </span>
      </div>

      {/* Centre: Undo/Redo & Storey Tabs */}
      <div className="flex items-center gap-2">
        <div className="flex items-center bg-surface-2 rounded-lg p-0.5 border border-border">
          <button
            onClick={undo}
            disabled={!canUndo()}
            aria-label="Undo"
            title="Undo (Ctrl+Z)"
            className="p-1.5 rounded text-text hover:bg-surface disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            onClick={redo}
            disabled={!canRedo()}
            aria-label="Redo"
            title="Redo (Ctrl+Y or Ctrl+Shift+Z)"
            className="p-1.5 rounded text-text hover:bg-surface disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>

        <div className="h-4 w-px bg-border mx-1 hidden sm:block" />

        {/* Storey tabs */}
        <div className="hidden sm:flex items-center bg-surface-2 rounded-lg p-0.5 border border-border text-xs">
          {project.storeys.map((storey) => (
            <button
              key={storey.id}
              onClick={() => setActiveStoreyId(storey.id)}
              className={`px-3 py-1 rounded-md font-medium transition-colors ${
                activeStoreyId === storey.id
                  ? 'bg-surface text-accent shadow-sm'
                  : 'text-text-muted hover:text-text'
              }`}
            >
              {storey.name}
            </button>
          ))}
          <button
            onClick={() => addStorey()}
            title="Add storey"
            aria-label="Add storey"
            className="p-1 rounded text-text-muted hover:text-text hover:bg-surface ml-0.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Right: View Mode Segmented Control, Export, Theme */}
      <div className="flex items-center gap-2">
        {/* View mode buttons */}
        <div className="flex items-center bg-surface-2 rounded-lg p-0.5 border border-border text-xs">
          {(
            [
              { id: 'split', label: 'Split (1)' },
              { id: '2d', label: '2D (2)' },
              { id: '3d', label: '3D (3)' },
              { id: 'walk', label: 'Walk (4)' },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              onClick={() => setViewMode(mode.id as ViewMode)}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                viewMode === mode.id
                  ? 'bg-accent text-white shadow-sm'
                  : 'text-text-muted hover:text-text'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <div className="h-4 w-px bg-border mx-1 hidden md:block" />

        {/* Export / Share */}
        <button
          aria-label="Share project"
          title="Share"
          className="p-2 rounded-lg text-text-muted hover:text-text hover:bg-surface-2 transition-colors hidden md:block"
        >
          <Share2 className="w-4 h-4" />
        </button>

        <button
          aria-label="Export project"
          title="Export (PNG, PDF, GLB)"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-2 hover:bg-border text-xs font-medium text-text border border-border transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Export</span>
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} theme`}
          className="p-2 rounded-lg text-text-muted hover:text-text hover:bg-surface-2 transition-colors ml-1"
        >
          {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-warning" />}
        </button>
      </div>
    </header>
  );
};
