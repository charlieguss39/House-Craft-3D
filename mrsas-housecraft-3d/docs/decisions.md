# Decisions Log

This document records architectural and technical decisions made where the specification or guidelines left implementation details open.

## 1. 2D Plan Editor Rendering: Canvas / React-Konva
- **Decision:** Use `react-konva` for the 2D floor plan editor canvas.
- **Rationale:** `react-konva` provides high performance for large numbers of wall nodes, snappy transform handles, crisp line drawing, and direct event handling without manual DOM overhead.
- **Date:** 2026-11-27

## 2. Opening Wall Cutouts: three-bvh-csg
- **Decision:** Use `three-bvh-csg` for procedural boolean operations when embedding doors and windows into walls.
- **Rationale:** Provides accelerated bounding-volume hierarchy CSG queries in Three.js, ensuring performant wall subtraction meshes.
- **Date:** 2026-11-27

## 3. History Middleware: Transactional Drag Batching
- **Decision:** Batch continuous pointer drags and terrain brush strokes into single atomic undo steps on pointer up.
- **Rationale:** Prevents flooding the 200-item undo stack with micro-movements, ensuring smooth Ctrl+Z rollbacks.
- **Date:** 2026-11-27
