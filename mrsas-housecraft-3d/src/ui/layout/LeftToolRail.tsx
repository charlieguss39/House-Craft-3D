import React, { useState } from 'react';
import {
  MousePointer2,
  Square,
  DoorOpen,
  AppWindow,
  Maximize2,
  Home,
  Trees,
  Box,
  Ruler,
  HelpCircle,
} from 'lucide-react';
import { useEditorStore, ToolType, LandscapeSubTool } from '@/store/editor.store';

interface ToolItem {
  id: ToolType;
  label: string;
  icon: React.ElementType;
  keyHint: string;
}

const TOOLS: ToolItem[] = [
  { id: 'select', label: 'Select', icon: MousePointer2, keyHint: 'V' },
  { id: 'wall', label: 'Wall', icon: Square, keyHint: 'W' },
  { id: 'door', label: 'Door', icon: DoorOpen, keyHint: 'D' },
  { id: 'window', label: 'Window', icon: AppWindow, keyHint: 'N' },
  { id: 'room', label: 'Room', icon: Maximize2, keyHint: 'R' },
  { id: 'roof', label: 'Roof', icon: Home, keyHint: 'O' },
  { id: 'landscape', label: 'Landscape', icon: Trees, keyHint: 'L' },
  { id: 'objects', label: 'Objects', icon: Box, keyHint: 'B' },
  { id: 'measure', label: 'Measure', icon: Ruler, keyHint: 'M' },
];

const LANDSCAPE_SUBTOOLS: { id: LandscapeSubTool; label: string }[] = [
  { id: 'terrain', label: 'Terrain Brush' },
  { id: 'lawn', label: 'Lawn Polygon' },
  { id: 'path', label: 'Path / Walkway' },
  { id: 'driveway', label: 'Driveway' },
  { id: 'water', label: 'Water / Pool' },
  { id: 'fence', label: 'Fence Line' },
  { id: 'plants', label: 'Trees & Shrubs' },
  { id: 'beds', label: 'Flower Beds' },
];

export const LeftToolRail: React.FC = () => {
  const { activeTool, setActiveTool, landscapeSubTool, setLandscapeSubTool } =
    useEditorStore();
  const [flyoutOpen, setFlyoutOpen] = useState(false);

  const handleToolClick = (tool: ToolType) => {
    setActiveTool(tool);
    if (tool === 'landscape') {
      setFlyoutOpen(!flyoutOpen);
    } else {
      setFlyoutOpen(false);
    }
  };

  return (
    <aside className="w-[64px] bg-surface border-r border-border flex flex-col justify-between py-3 items-center z-20 flex-shrink-0 relative select-none">
      {/* Primary Tools List */}
      <div className="flex flex-col gap-1.5 w-full px-2">
        {TOOLS.map((tool) => {
          const Icon = tool.icon;
          const isActive = activeTool === tool.id;

          return (
            <button
              key={tool.id}
              onClick={() => handleToolClick(tool.id)}
              aria-label={`${tool.label} (${tool.keyHint})`}
              title={`${tool.label} [${tool.keyHint}]`}
              className={`w-full py-2 flex flex-col items-center justify-center rounded-lg transition-all relative group ${
                isActive
                  ? 'bg-accent-soft text-accent font-medium shadow-sm'
                  : 'text-text-muted hover:text-text hover:bg-surface-2'
              }`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-[11px] leading-none tracking-tight">{tool.label}</span>

              {/* Shortcut badge on hover */}
              <span className="absolute left-[70px] bg-surface text-text text-[11px] px-2 py-0.5 rounded shadow-floating border border-border opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                {tool.label} ({tool.keyHint})
              </span>
            </button>
          );
        })}
      </div>

      {/* Landscape Sub-Tool Flyout (220px wide) */}
      {activeTool === 'landscape' && flyoutOpen && (
        <div className="absolute left-[64px] top-12 w-[220px] bg-surface border border-border rounded-r-xl shadow-floating p-3 z-30 flex flex-col gap-1">
          <div className="text-xs font-semibold text-text uppercase tracking-wider mb-1">
            Landscape Tools
          </div>
          {LANDSCAPE_SUBTOOLS.map((sub) => (
            <button
              key={sub.id}
              onClick={() => {
                setLandscapeSubTool(sub.id);
                setFlyoutOpen(false);
              }}
              className={`px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors flex items-center justify-between ${
                landscapeSubTool === sub.id
                  ? 'bg-accent text-white'
                  : 'text-text hover:bg-surface-2'
              }`}
            >
              <span>{sub.label}</span>
              {landscapeSubTool === sub.id && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
            </button>
          ))}
        </div>
      )}

      {/* Bottom: Help / Shortcut Cheat Sheet Button */}
      <div className="w-full px-2 pt-2 border-t border-border">
        <button
          aria-label="Keyboard shortcuts and cheat sheet"
          title="Shortcuts (?)"
          className="w-full py-2 flex flex-col items-center justify-center rounded-lg text-text-muted hover:text-text hover:bg-surface-2 transition-colors"
        >
          <HelpCircle className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-none">Help</span>
        </button>
      </div>
    </aside>
  );
};
