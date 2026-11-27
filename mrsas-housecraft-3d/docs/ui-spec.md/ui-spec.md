# MrSas HouseCraft 3D: UI Specification

This file is the single source of truth for layout, styling and interaction. Implement it exactly. If a detail is missing, choose the simplest, cleanest option and record the decision in `/docs/decisions.md`.

## 1. Principles

1. Canvas first: the 2D plan and 3D view take about 85% of the screen. Panels are slim and collapsible.
2. One obvious tool at a time: the active tool is highlighted and the status bar shows a hint (for example "Click to place the first wall point. Press Esc to cancel.").
3. Direct manipulation: drag, snap and resize on the canvas. Use the side panel only for precise values.
4. Everything is undoable: Ctrl/Cmd+Z and Ctrl/Cmd+Shift+Z always work.
5. Calm, modern look: soft neutrals, one accent colour, generous spacing, rounded corners, subtle shadows.
6. Progressive disclosure: simple tools first, advanced options behind "More" sections.

## 2. Screen layout (desktop, 1440 x 900 reference)

```
+--------------------------------------------------------------------------------+
| TOP BAR: Logo | Project name | Undo Redo | Storey tabs | View mode | Share/Export |
+------+-------------------------------------------------------+-----------------+
| LEFT |  WORKSPACE (resizable split)                          |  RIGHT PANEL    |
| TOOL |  +---------------------+-----------------------+      |  (contextual)   |
| RAIL |  |  2D PLAN            |  3D VIEW              |      |  Properties     |
|      |  |  grid, snapping,    |  orbit, sun, shadows  |      |  Materials      |
|      |  |  dimensions         |  live sync            |      |  Library        |
|      |  +---------------------+-----------------------+      |  Layers         |
|      |  Floating mini-toolbar (zoom, fit, view mode)         |                 |
+------+-------------------------------------------------------+-----------------+
| BOTTOM BAR: Sun/time slider | Season | Grid/Snap toggles | Status hint | Zoom   |
+--------------------------------------------------------------------------------+
```

| Region | Size | Behaviour |
|---|---|---|
| Top bar | 56 px tall | Fixed |
| Left tool rail | 64 px wide | Icons with 11 px labels. Sub-tools open a 220 px flyout |
| Right panel | 320 px wide | Collapsible to 0, resizable 280 to 420 px |
| Bottom bar | 44 px tall | Fixed |
| Workspace | Remaining space | Draggable divider between 2D and 3D panes |

## 3. View modes

| Mode | Shows | Shortcut |
|---|---|---|
| Split | 2D plan left, 3D right (default) | 1 |
| 2D only | Full plan editor | 2 |
| 3D only | Full 3D with select, move and materials | 3 |
| Walkthrough | First-person eye-level camera, WASD plus mouse | 4 |

The 3D view has a floating camera control: Orbit, Bird's-eye, Walk, Reset view.

## 4. Left tool rail

| # | Tool | Key | Behaviour |
|---|---|---|---|
| 1 | Select | V | Click, box-select, move, rotate, resize |
| 2 | Wall | W | Click to chain segments. Type a length and press Enter for exact values. Shift locks angles |
| 3 | Door | D | Hover a wall to preview, click to place. Types: single, double, sliding, garage |
| 4 | Window | N | Same as door. Types: standard, wide, floor-to-ceiling, corner |
| 5 | Room | R | Detects closed wall loops, shows label and area, sets floor material |
| 6 | Roof | O | Pick footprint, then style (gable, hip, flat, shed), pitch, overhang |
| 7 | Landscape | L | Flyout: Terrain, Lawn, Path, Driveway, Water, Fence, Plants, Garden beds |
| 8 | Objects | B | Opens the object library in the right panel |
| 9 | Measure | M | Distance and area |

A "?" button at the bottom of the rail opens the shortcut cheat sheet.

## 5. Top bar

- Left: logo, editable project name (click to rename), save state ("Saved just now").
- Centre: Undo, Redo, storey tabs (Ground, First, "+ Add storey"), roof and terrain visibility toggles.
- Right: view-mode segmented control, Share, Export menu (PNG, PDF plan, glTF), theme toggle, settings menu.

## 6. Right panel

Four tabs: **Properties, Materials, Library, Layers**.

**Properties** changes with the selection:

| Selection | Fields |
|---|---|
| Nothing | Units, grid size, storey height, default wall thickness |
| Wall | Length, thickness, height, inside and outside material, offset |
| Door or window | Type, width, height, sill height, flip, swing direction |
| Room | Name, floor material, ceiling height, area (read-only) |
| Roof | Style, pitch, overhang, material, thickness |
| Plant or object | Position, rotation, scale, variant, season (plants) |
| Terrain tool | Brush size, strength, mode (raise, lower, smooth, flatten) |

**Materials:** swatch grid with search and categories (brick, plaster, wood, stone, metal, glass, tile). Click to apply to the selection. Style presets (Modern, Scandinavian, Rustic, Minimal) restyle the whole house in one click.

**Library:** searchable, categorised thumbnails, drag onto the 2D plan or 3D view. Categories: Furniture, Kitchen and bath, Lighting, Trees, Shrubs, Flowers, Outdoor, Vehicles.

**Layers:** storeys and object groups with visibility and lock toggles.

## 7. Bottom bar

- Sun control: time-of-day slider with sun/moon icon, plus date picker. Drives light direction and shadows.
- Season: Spring, Summer, Autumn, Winter (changes foliage colour and density).
- Toggles: Grid, Snap, Dimensions, Shadows.
- Status hint: one line of context help for the active tool.
- Zoom: percentage and a "fit to screen" button.

## 8. Interactions

- Snapping: grid, wall endpoints, wall midpoints, 15-degree angles. Show a visible snap indicator and a live length label.
- Hover: soft accent highlight. Selection: solid accent outline with handles at corners.
- Live sync: edits appear in 3D within one frame. A new wall rises with a 150 ms ease.
- Right-click menu: Duplicate, Delete, Lock, Bring to front, Change material.
- Toasts: bottom-centre, auto-dismiss, with Undo where relevant.
- Command palette: Ctrl/Cmd+K.
- Empty state: start screen with templates (Studio, 2-bed, 3-bed villa, Blank) and an "Open recent" list.
- Onboarding: skippable 4-step tour (draw walls, add doors, view in 3D, design the landscape).

## 9. Responsive behaviour

| Width | Layout |
|---|---|
| 1280 px and above | Full layout as above |
| 768 to 1279 px | Right panel becomes an overlay drawer. Split view becomes a 2D/3D toggle |
| Below 768 px | 3D-first with a 2D mini-map, bottom sheet for properties, bottom toolbar for tools. One finger pans, two fingers zoom and rotate |

## 10. Design tokens

Define these as CSS variables and map them in `tailwind.config`. Never hard-code colours in components.

### Colour, light theme

| Token | Value | Use |
|---|---|---|
| `--bg` | #F6F7F9 | App background |
| `--surface` | #FFFFFF | Panels, cards |
| `--surface-2` | #EEF0F4 | Inputs, hover |
| `--border` | #E2E5EB | Dividers |
| `--text` | #14171F | Primary text |
| `--text-muted` | #667085 | Secondary text |
| `--accent` | #3B6EF6 | Active tool, primary buttons, selection |
| `--accent-soft` | #E6EDFE | Accent backgrounds |
| `--success` | #1F9D6B | Saved, valid |
| `--warning` | #E8A317 | Warnings |
| `--danger` | #D9435B | Delete, errors |
| `--canvas-grid` | #D9DEE7 | 2D grid lines |
| `--wall-2d` | #2B2F3A | Wall fill in plan |

### Colour, dark theme

| Token | Value |
|---|---|
| `--bg` | #0E1015 |
| `--surface` | #171A21 |
| `--surface-2` | #20242D |
| `--border` | #2B303B |
| `--text` | #EDEFF4 |
| `--text-muted` | #98A0B3 |
| `--accent` | #6C93FF |
| `--canvas-grid` | #2A2F3A |

Other dark tokens reuse the light values unless contrast fails.

### Typography

- Font: Inter, fallback `system-ui, sans-serif`. Use `font-variant-numeric: tabular-nums` for dimensions and numeric fields.
- Sizes: 11 (labels), 12 (captions), 13 (panel body), 14 (default), 16 (section titles), 20 (dialogs), 28 (empty-state headline).
- Weights: 400 body, 500 labels and buttons, 600 titles.

### Shape, spacing, depth, motion

- Radius: 6 px inputs, 10 px buttons and cards, 14 px panels and dialogs, full for pills and avatars.
- Spacing scale: 4, 8, 12, 16, 24, 32 px.
- Panel shadow: `0 1px 2px rgba(16,24,40,.06), 0 4px 12px rgba(16,24,40,.06)`.
- Floating toolbar and menu shadow: `0 8px 24px rgba(16,24,40,.12)`.
- Icons: Lucide, 20 px, 1.75 stroke.
- Motion: 120 to 200 ms ease-out. Respect `prefers-reduced-motion`.

### 3D scene

- Sky: soft gradient sky (drei `Sky` or an HDRI). Ground: light grey-green plane.
- Defaults: off-white plaster walls, slate-grey roof, translucent faintly blue glass.
- Shadows: soft shadow maps, sun position driven by the time slider.
- Selection: accent outline plus a gizmo for move, rotate, scale.
- Render quality toggle: Low, Medium, High.

## 11. Components to build

ToolButton, SegmentedControl, Slider with numeric input, NumberField with unit suffix, ColorSwatch grid, MaterialCard, LibraryCard, PanelSection (collapsible), Tabs, Tooltip with shortcut chip, Modal, Toast, ContextMenu, Dropdown, Switch, CommandPalette, EmptyState, Skeleton loaders.

## 12. Accessibility

- Every tool reachable by keyboard, with a visible 2 px accent focus ring.
- WCAG AA contrast in both themes.
- `aria-label` on all icon-only buttons.
- Selection is shown by outline plus handles, never by colour alone.

## 13. Acceptance checks for the UI

- [ ] Layout matches section 2 at 1440 x 900 in both themes.
- [ ] Split divider resizes, and right panel collapses and resizes within limits.
- [ ] All tools in section 4 are present with correct shortcuts and tooltips.
- [ ] Properties panel changes with the selection as in section 6.
- [ ] Only design tokens are used for colour, radius, spacing and shadow.
- [ ] Responsive behaviour works at 1280, 1024 and 390 px widths.
- [ ] Keyboard navigation and focus rings work on every control.
