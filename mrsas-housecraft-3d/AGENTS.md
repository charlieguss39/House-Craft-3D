# MrSas HouseCraft 3D: Agent Rules

Read this file and `/docs/ui-spec.md` before planning or writing any code. These rules apply to every task and every phase.

## Project summary

MrSas HouseCraft 3D is a browser-based tool to design houses and landscapes. Users draw a floor plan in 2D and see it live in 3D. They add doors, windows, roofs, storeys, terrain, plants and objects, then export the result.

## Tech stack (do not change without asking)

- React 18, TypeScript (strict), Vite
- Three.js via @react-three/fiber and @react-three/drei
- Zustand with immer, plus a custom undo/redo history middleware
- Tailwind CSS, shadcn/ui, Lucide icons
- react-konva for the 2D editor (SVG is allowed if you justify it in the plan)
- three-bvh-csg (or equivalent) for door and window openings
- Zod for data schemas
- Vitest and React Testing Library for unit tests, Playwright for end-to-end tests
- ESLint and Prettier

## Architecture rules

1. **Single source of truth.** The project is plain JSON in the Zustand store. The 2D and 3D views are pure functions of that data.
2. **Never store geometry in the store.** No meshes, no Three.js objects, no computed shapes. Derive them in the views and memoise.
3. **Schemas first.** All data types live in `/src/model` as Zod schemas with inferred TypeScript types.
4. **Typed actions only.** Every change goes through a typed store action. No direct state mutation from components.
5. **Everything is undoable.** Every action goes on the history stack (max 200). Group drags and terrain strokes into one undo step.
6. **Pure geometry code.** Snapping, wall joins, room detection, roof generation and opening placement live in `/src/lib`. They are framework-free and unit-tested.
7. **Persistence behind an interface.** Auto-save to IndexedDB and import/export as `.json`, behind a storage interface so cloud storage can be added later.

## Folder structure

```
/src/model      Zod schemas and types
/src/store      Zustand store, actions, history
/src/editor2d   2D plan editor
/src/viewer3d   3D scene and cameras
/src/ui         Shared UI components, panels, layout
/src/lib        Pure geometry and helper code
/src/assets     Textures, models, icons, with a licence manifest
/tests          Unit and end-to-end tests
/docs           ui-spec.md, decisions.md
```

## Data model (summary)

- Project: id, name, units, storeys, terrain, landscape items, settings
- Storey: id, level, height, walls, rooms, openings, objects, roof (optional)
- Wall: id, start, end, thickness, height, inside material, outside material
- Opening: id, wallId, type (door or window), subtype, offset along wall, width, height, sill height, flip
- Room: id, wall loop, name, floor material, ceiling height (derived from closed wall loops)
- Roof: id, storeyId, style (gable, hip, flat, shed), pitch, overhang, material
- Terrain: size, resolution, heightmap
- LandscapeItem: id, type (lawn, path, driveway, water, fence, plant, bed, object), position or geometry, params

Ask before changing this model.

## UI rules

- Follow `/docs/ui-spec.md` exactly: layout, sizes, design tokens, light and dark themes, responsive behaviour.
- Use CSS variables and Tailwind tokens for colour, radius, spacing and shadow. Never hard-code colours in components.
- Every icon-only button has an `aria-label`. Every control has a visible focus ring.
- No lorem ipsum or fake data in the final UI. Use realistic defaults: 2.7 m storey height, 0.2 m exterior wall thickness, metric units with an imperial toggle.

## Performance targets

- 60 fps on a mid-range laptop for a two-storey house with 100 objects.
- Use instancing for repeated plants. Memoise derived geometry. Do not rebuild meshes on unrelated state changes.

## Workflow rules

1. Produce a Plan artifact first (architecture, data model, folder structure, tasks per phase, risks, acceptance criteria). Stop and wait for approval before writing code.
2. Work one phase at a time, in the order P0 to P6.
3. For each phase: implement, then run lint, type-check and tests, then start the dev server and verify in the browser. Attach screenshots of the 2D and 3D views.
4. Do not mark a phase complete if lint, types or tests fail.
5. After each phase, report what was built, how to test it by hand, known limitations and the next step. Wait for approval before the next phase.
6. Ask before adding any dependency not listed above, and before changing the data model.
7. Record any decision you make where the spec was silent in `/docs/decisions.md`.

## Coding standards

- TypeScript strict mode. No `any` unless justified in a comment.
- Small, focused components and functions. Prefer named exports.
- Write tests for all pure geometry and store logic.
- Use conventional commits (`feat:`, `fix:`, `test:`, `docs:`, `chore:`). Keep commits small.
- Keep `README.md` (setup and usage) and `CHANGELOG.md` up to date.
- Use only free or CC0 3D assets, and list each one with its licence in `/src/assets/LICENSES.md`.

## Definition of done (whole project)

- A closed four-wall house with two windows, one door and a gable roof appears live in 3D within one frame of each edit.
- Undo and redo work for every action, including drags and terrain strokes.
- Reloading the page restores the project.
- Terrain can be sculpted, and lawn, paths and trees can be added. Plants respond to season.
- The sun slider visibly moves shadows.
- PNG, PDF (with scale) and GLB exports open correctly.
- Lighthouse accessibility score of 90 or higher, no console errors, 60 fps on the reference scene.
