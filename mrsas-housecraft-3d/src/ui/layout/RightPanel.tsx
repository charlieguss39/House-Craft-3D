import React, { useRef, useState, useCallback, useEffect } from 'react';
import {
  SlidersHorizontal,
  Palette,
  LayoutGrid,
  Layers as LayersIcon,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { useEditorStore, RightPanelTab } from '@/store/editor.store';
import { useProjectStore } from '@/store/project.store';

export const RightPanel: React.FC = () => {
  const {
    rightPanelOpen,
    setRightPanelOpen,
    rightPanelWidth,
    setRightPanelWidth,
    rightPanelTab,
    setRightPanelTab,
    selection,
  } = useEditorStore();
  const { project } = useProjectStore();

  const [isResizing, setIsResizing] = useState(false);
  const startXRef = useRef(0);
  const startWidthRef = useRef(rightPanelWidth);

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    setIsResizing(true);
    startXRef.current = e.clientX;
    startWidthRef.current = rightPanelWidth;
  };

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      if (!isResizing) return;
      const deltaX = startXRef.current - e.clientX;
      setRightPanelWidth(startWidthRef.current + deltaX);
    },
    [isResizing, setRightPanelWidth]
  );

  const handlePointerUp = useCallback(() => {
    setIsResizing(false);
  }, []);

  useEffect(() => {
    if (isResizing) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
    }
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isResizing, handlePointerMove, handlePointerUp]);

  const tabs: { id: RightPanelTab; label: string; icon: React.ElementType }[] = [
    { id: 'properties', label: 'Properties', icon: SlidersHorizontal },
    { id: 'materials', label: 'Materials', icon: Palette },
    { id: 'library', label: 'Library', icon: LayoutGrid },
    { id: 'layers', label: 'Layers', icon: LayersIcon },
  ];

  if (!rightPanelOpen) {
    return (
      <div className="h-full bg-surface border-l border-border flex flex-col items-center py-3 z-10">
        <button
          onClick={() => setRightPanelOpen(true)}
          aria-label="Open side panel"
          title="Open panel"
          className="p-1.5 rounded-lg text-text-muted hover:text-text hover:bg-surface-2 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <aside
      style={{ width: `${rightPanelWidth}px` }}
      className="h-full bg-surface border-l border-border flex flex-col z-10 relative select-none"
    >
      {/* Resizing Edge */}
      <div
        onPointerDown={handlePointerDown}
        className="absolute left-0 top-0 w-1.5 h-full -ml-1 cursor-col-resize hover:bg-accent active:bg-accent transition-colors z-20"
      />

      {/* Panel Tab Navigation Bar */}
      <div className="h-11 border-b border-border flex items-center justify-between px-2">
        <div className="flex items-center gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = rightPanelTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setRightPanelTab(tab.id)}
                aria-label={tab.label}
                title={tab.label}
                className={`p-1.5 rounded-lg flex items-center gap-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-accent-soft text-accent'
                    : 'text-text-muted hover:text-text hover:bg-surface-2'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Collapse button */}
        <button
          onClick={() => setRightPanelOpen(false)}
          aria-label="Collapse panel"
          title="Collapse panel"
          className="p-1 rounded text-text-muted hover:text-text hover:bg-surface-2 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Tab Body */}
      <div className="flex-1 overflow-y-auto p-4 text-xs text-text">
        {rightPanelTab === 'properties' && (
          <div className="flex flex-col gap-4">
            <div className="font-semibold text-sm text-text">
              {selection.type === 'none'
                ? 'Project Defaults'
                : `${selection.type.toUpperCase()} Properties`}
            </div>

            {selection.type === 'none' && (
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center py-1 border-b border-border">
                  <span className="text-text-muted">Units</span>
                  <span className="font-medium capitalize">{project.units}</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-border">
                  <span className="text-text-muted">Storey Height</span>
                  <span className="font-medium tabular-nums">2.70 m</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-border">
                  <span className="text-text-muted">Exterior Wall Thickness</span>
                  <span className="font-medium tabular-nums">0.20 m</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-border">
                  <span className="text-text-muted">Grid Interval</span>
                  <span className="font-medium tabular-nums">0.50 m</span>
                </div>
              </div>
            )}

            {selection.type !== 'none' && (
              <div className="text-text-muted italic">
                Active selection: {selection.type} ({selection.id || 'new'})
              </div>
            )}
          </div>
        )}

        {rightPanelTab === 'materials' && (
          <div className="flex flex-col gap-3">
            <div className="font-semibold text-sm text-text">Style Presets</div>
            <div className="grid grid-cols-2 gap-2">
              {['Modern', 'Scandinavian', 'Rustic', 'Minimal'].map((preset) => (
                <button
                  key={preset}
                  className="p-2 rounded-lg border border-border bg-surface-2 hover:border-accent font-medium text-xs text-center transition-colors"
                >
                  {preset}
                </button>
              ))}
            </div>

            <div className="font-semibold text-sm text-text mt-3">Material Swatches</div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { name: 'Plaster White', color: '#F4F4F6' },
                { name: 'Modern Brick', color: '#B35446' },
                { name: 'Oak Wood', color: '#C69C6D' },
                { name: 'Stone Grey', color: '#8E9299' },
                { name: 'Slate Roof', color: '#2C3539' },
                { name: 'Glass Clear', color: '#BEE3F8' },
              ].map((mat) => (
                <div
                  key={mat.name}
                  className="flex flex-col items-center gap-1 p-1.5 rounded-lg border border-border hover:border-accent cursor-pointer transition-colors"
                >
                  <div
                    style={{ backgroundColor: mat.color }}
                    className="w-full h-10 rounded border border-black/10"
                  />
                  <span className="text-[10px] text-center text-text-muted truncate w-full">
                    {mat.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {rightPanelTab === 'library' && (
          <div className="flex flex-col gap-2">
            <div className="font-semibold text-sm text-text">Object Library</div>
            <p className="text-text-muted text-[11px]">
              Drag and drop furniture and landscape assets into the 2D or 3D viewport.
            </p>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {[
                'Sofa 3-Seat',
                'Dining Table',
                'King Bed',
                'Kitchen Counter',
                'Oak Tree',
                'Outdoor Bench',
              ].map((item) => (
                <div
                  key={item}
                  className="p-3 rounded-lg border border-border bg-surface-2 flex flex-col items-center justify-center text-center font-medium cursor-grab active:cursor-grabbing hover:border-accent transition-colors"
                >
                  <div className="w-8 h-8 rounded bg-accent/10 text-accent flex items-center justify-center mb-1 font-bold">
                    3D
                  </div>
                  <span className="text-[11px] truncate w-full">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {rightPanelTab === 'layers' && (
          <div className="flex flex-col gap-2">
            <div className="font-semibold text-sm text-text">Storeys & Layers</div>
            {project.storeys.map((storey) => (
              <div
                key={storey.id}
                className="flex items-center justify-between p-2 rounded-lg bg-surface-2 border border-border"
              >
                <span className="font-medium">{storey.name}</span>
                <span className="text-text-muted text-[11px]">{storey.walls.length} walls</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};
