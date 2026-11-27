# Changelog

All notable changes to MrSas HouseCraft 3D will be documented in this file.

## [0.1.0] - 2026-11-27
### Added
- **Phase P0: Project Setup & UI Shell Architecture**:
  - Full TypeScript strict configuration, Vite config with Path Aliases (`@/*`), and Vitest runner setup.
  - Tailwind CSS configuration mapped to CSS variable tokens from `ui-spec.md` for light and dark themes.
  - Complete application shell with:
    - TopBar (56px) with logo, project renaming, undo/redo, storey tabs, view mode controls (Split, 2D, 3D, Walk), and export.
    - LeftToolRail (64px) with Select (V), Wall (W), Door (D), Window (N), Room (R), Roof (O), Landscape (L) with 220px subtool flyout, Objects (B), Measure (M).
    - WorkspaceSplit with live pointer drag resizing.
    - RightPanel (320px) resizable and collapsible with Properties, Materials, Library, and Layers tabs.
    - BottomBar (44px) with dynamic Sun/Time slider, Season selector, Grid/Snap/Shadow toggles, status hint, and zoom controls.
  - Complete Zod schemas and inferred TypeScript types in `/src/model` (Wall, Opening, Room, Roof, Storey, Terrain, LandscapeItem, Project).
  - Zustand state stores (`editor.store.ts` and `project.store.ts`) with custom 200-depth history middleware supporting continuous drag transaction batching.
  - Initial 2D canvas view and Three.js 3D viewport with R3F, sky, infinite grid, and orbit camera.
  - Unit tests for history middleware.
  - Asset license manifest in `/src/assets/LICENSES.md`.
