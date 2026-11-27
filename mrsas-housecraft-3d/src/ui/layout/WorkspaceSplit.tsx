import React, { useRef, useState, useCallback, useEffect } from 'react';
import { useEditorStore } from '@/store/editor.store';

interface WorkspaceSplitProps {
  leftView: React.ReactNode;
  rightView: React.ReactNode;
}

export const WorkspaceSplit: React.FC<WorkspaceSplitProps> = ({ leftView, rightView }) => {
  const { viewMode, splitRatio, setSplitRatio } = useEditorStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      if (!isDragging || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const newRatio = (e.clientX - rect.left) / rect.width;
      setSplitRatio(newRatio);
    },
    [isDragging, setSplitRatio]
  );

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
    }
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging, handlePointerMove, handlePointerUp]);

  // Handle distinct view modes
  if (viewMode === '2d') {
    return (
      <div ref={containerRef} className="flex-1 h-full overflow-hidden relative">
        {leftView}
      </div>
    );
  }

  if (viewMode === '3d' || viewMode === 'walk') {
    return (
      <div ref={containerRef} className="flex-1 h-full overflow-hidden relative">
        {rightView}
      </div>
    );
  }

  // Split View Mode (Default)
  return (
    <div
      ref={containerRef}
      className={`flex-1 h-full overflow-hidden flex relative select-none ${
        isDragging ? 'cursor-col-resize select-none' : ''
      }`}
    >
      {/* 2D Plan View */}
      <div
        style={{ width: `${splitRatio * 100}%` }}
        className="h-full relative overflow-hidden bg-bg border-r border-border"
      >
        {leftView}
      </div>

      {/* Resizable Divider Handle */}
      <div
        onPointerDown={handlePointerDown}
        className="w-2 -ml-1 h-full z-10 cursor-col-resize flex items-center justify-center hover:bg-accent/40 active:bg-accent transition-colors group"
      >
        <div className="w-1 h-12 bg-border group-hover:bg-accent rounded-full transition-colors" />
      </div>

      {/* 3D View */}
      <div
        style={{ width: `${(1 - splitRatio) * 100}%` }}
        className="h-full relative overflow-hidden bg-[#0a0a0f]"
      >
        {rightView}
      </div>
    </div>
  );
};
