import React from 'react';
import { TopBar } from './TopBar';
import { LeftToolRail } from './LeftToolRail';
import { WorkspaceSplit } from './WorkspaceSplit';
import { RightPanel } from './RightPanel';
import { BottomBar } from './BottomBar';

interface AppLayoutProps {
  leftView: React.ReactNode;
  rightView: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ leftView, rightView }) => {
  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-bg text-text">
      {/* Top Navigation Bar (56px) */}
      <TopBar />

      {/* Main Workspace Area (Center) */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Tool Rail (64px) */}
        <LeftToolRail />

        {/* Resizable 2D/3D Workspace Split */}
        <WorkspaceSplit leftView={leftView} rightView={rightView} />

        {/* Right Contextual Side Panel (320px collapsible) */}
        <RightPanel />
      </div>

      {/* Bottom Status & Control Bar (44px) */}
      <BottomBar />
    </div>
  );
};
