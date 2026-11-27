import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Sky } from '@react-three/drei';
import { useProjectStore } from '@/store/project.store';
import { useEditorStore } from '@/store/editor.store';
import { RotateCcw, Video, Compass } from 'lucide-react';

const SceneLightingAndEnvironment: React.FC = () => {
  const { project } = useProjectStore();
  const sunTime = project.settings.sunTime;

  // Convert 24h sun time to sun elevation and azimuth
  // Midday 12 = 90 deg elevation (high noon)
  const hourAngle = ((sunTime - 12) / 12) * Math.PI;
  const sunElevation = Math.max(0.05, Math.sin((sunTime / 24) * Math.PI));
  const sunX = Math.sin(hourAngle) * 50;
  const sunY = sunElevation * 50;
  const sunZ = Math.cos(hourAngle) * 50;

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[sunX, sunY, sunZ]}
        intensity={1.2}
        castShadow={project.settings.showShadows}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={150}
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
        shadow-bias={-0.0001}
      />
      <Sky
        distance={450000}
        sunPosition={[sunX, sunY, sunZ]}
        inclination={0}
        azimuth={0.25}
      />
    </>
  );
};

export const Scene3D: React.FC = () => {
  const { viewMode } = useEditorStore();
  const { project } = useProjectStore();

  return (
    <div className="w-full h-full relative overflow-hidden bg-[#0e1015]">
      {/* 3D View Status / Camera Floating Pill */}
      <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur-sm border border-border px-3 py-1.5 rounded-lg shadow-panel text-xs flex items-center gap-2 z-10 select-none">
        <span className="font-semibold text-text uppercase tracking-wider text-[10px]">
          3D Live View
        </span>
        <span className="text-border">|</span>
        <span className="text-text-muted">Camera:</span>
        <span className="font-medium text-accent capitalize">
          {viewMode === 'walk' ? 'Walkthrough' : 'Orbit'}
        </span>
      </div>

      {/* Floating Camera Quick Controls */}
      <div className="absolute top-3 right-3 bg-surface/90 backdrop-blur-sm border border-border p-1 rounded-lg shadow-panel flex items-center gap-1 z-10 select-none">
        <button
          aria-label="Orbit view"
          title="Orbit View"
          className="p-1.5 rounded text-accent hover:bg-surface-2 transition-colors"
        >
          <Compass className="w-4 h-4" />
        </button>
        <button
          aria-label="First person walk"
          title="Walkthrough View"
          className="p-1.5 rounded text-text-muted hover:text-text hover:bg-surface-2 transition-colors"
        >
          <Video className="w-4 h-4" />
        </button>
        <button
          aria-label="Reset camera"
          title="Reset Camera"
          className="p-1.5 rounded text-text-muted hover:text-text hover:bg-surface-2 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* React Three Fiber Canvas */}
      <Canvas
        shadows
        camera={{ position: [15, 12, 15], fov: 45 }}
        className="w-full h-full"
      >
        <Suspense fallback={null}>
          <SceneLightingAndEnvironment />

          {/* Reference Ground Plane with Grid */}
          <Grid
            renderOrder={-1}
            position={[0, -0.01, 0]}
            infiniteGrid
            cellSize={0.5}
            cellThickness={0.6}
            cellColor="#4a5568"
            sectionSize={2.5}
            sectionThickness={1.2}
            sectionColor="#718096"
            fadeDistance={50}
          />

          {/* Ground Base Mesh */}
          <mesh receiveShadow position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[100, 100]} />
            <meshStandardMaterial color="#2d3748" roughness={0.9} />
          </mesh>

          {/* Orbit Controls with smooth damping */}
          <OrbitControls
            makeDefault
            minDistance={2}
            maxDistance={80}
            maxPolarAngle={Math.PI / 2 - 0.05} // prevent going below ground
            enableDamping
            dampingFactor={0.05}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
