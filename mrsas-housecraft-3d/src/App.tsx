import React from 'react';
import { AppLayout } from './ui/layout/AppLayout';
import { Canvas2D } from './editor2d/Canvas2D';
import { Scene3D } from './viewer3d/Scene3D';

export const App: React.FC = () => {
  return <AppLayout leftView={<Canvas2D />} rightView={<Scene3D />} />;
};

export default App;
