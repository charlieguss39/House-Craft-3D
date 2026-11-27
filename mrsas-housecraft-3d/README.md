# MrSas HouseCraft 3D

> Modern browser-based 2D/3D house and landscape design tool built with React 18, TypeScript, Three.js, React-Three-Fiber, Zustand, and Tailwind CSS.

## Features
- **Live 2D Plan & 3D Synchronization**: Draw walls in 2D with snapping and watch them rise live in 3D.
- **Bi-directional Editing**: Direct manipulation in 2D and 3D with transform gizmos.
- **Full History**: 200-depth undo/redo stack with transaction batching for drags and brush strokes.
- **Lighting & Season Control**: Live sun-path tracking with dynamic soft shadows and 4-season vegetation.
- **Procedural Openings & Roofs**: Real CSG boolean holes for doors and windows, and parametric roof styles (Gable, Hip, Flat, Shed).
- **Landscape & Terrain**: 128x128 sculptable heightmap with brush tools (raise, lower, smooth, flatten) plus paths, lawns, and instanced plants.
- **Exporting**: PNG snapshots, scaled 2D PDF plans, and full 3D GLB/glTF export.

## Development Setup

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Run unit tests
npm test

# 4. Type check and build
npm run build
```

## Running in GitHub Codespaces or CI
This repository includes a `.devcontainer` configuration so you can open it directly in GitHub Codespaces with Node.js and all developer tooling pre-installed.
