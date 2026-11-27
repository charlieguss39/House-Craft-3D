import React from 'react';
import { useEditorStore } from '@/store/editor.store';
import { useProjectStore } from '@/store/project.store';

export const Canvas2D: React.FC = () => {
  const { zoom2D, activeTool } = useEditorStore();
  const { project } = useProjectStore();

  return (
    <div className="w-full h-full relative overflow-hidden bg-bg flex items-center justify-center">
      {/* 2D Grid Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `
            radial-gradient(circle, var(--canvas-grid) 1px, transparent 1px),
            linear-gradient(to right, var(--canvas-grid) 1px, transparent 1px),
            linear-gradient(to bottom, var(--canvas-grid) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px, 100px 100px, 100px 100px',
        }}
      />

      {/* Floating 2D View Controls */}
      <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur-sm border border-border px-3 py-1.5 rounded-lg shadow-panel text-xs flex items-center gap-2 z-10">
        <span className="font-semibold text-text uppercase tracking-wider text-[10px]">
          2D Plan Editor
        </span>
        <span className="text-border">|</span>
        <span className="text-text-muted">Tool:</span>
        <span className="font-medium text-accent capitalize">{activeTool}</span>
        <span className="text-border">|</span>
        <span className="tabular-nums text-text-muted">{zoom2D}%</span>
      </div>

      {/* Center Stage Placeholder / Guide */}
      <div className="flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-border/80 rounded-2xl max-w-sm bg-surface/40 backdrop-blur-sm z-0">
        <div className="w-12 h-12 rounded-xl bg-accent-soft text-accent flex items-center justify-center font-bold mb-3 shadow-sm">
          2D
        </div>
        <h3 className="font-semibold text-text text-sm mb-1">Interactive Floor Plan Canvas</h3>
        <p className="text-text-muted text-xs leading-relaxed">
          Select the <strong className="text-text">Wall tool (W)</strong> on the left rail to sketch
          exterior and interior walls with snap guides and live dimension labels.
        </p>
        <div className="mt-3 text-[11px] text-text-muted tabular-nums">
          Active Storey: {project.storeys[0]?.name}
        </div>
      </div>
    </div>
  );
};
