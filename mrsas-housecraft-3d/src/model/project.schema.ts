import { z } from 'zod';
import { StoreySchema } from './storey.schema';
import { TerrainSchema } from './terrain.schema';
import { LandscapeItemSchema } from './landscape.schema';

export const ProjectSettingsSchema = z.object({
  sunTime: z.number().min(0).max(24).default(14), // 2 PM
  date: z.string().default('2026-06-21'),
  season: z.enum(['spring', 'summer', 'autumn', 'winter']).default('summer'),
  renderQuality: z.enum(['low', 'medium', 'high']).default('high'),
  showShadows: z.boolean().default(true),
  showGrid: z.boolean().default(true),
  snapToGrid: z.boolean().default(true),
  showDimensions: z.boolean().default(true),
  gridSize: z.number().default(0.5), // 0.5m grid
});

export const ProjectSchema = z.object({
  id: z.string().uuid(),
  name: z.string().default('My Dream House'),
  units: z.enum(['metric', 'imperial']).default('metric'),
  storeys: z.array(StoreySchema),
  terrain: TerrainSchema,
  landscape: z.array(LandscapeItemSchema).default([]),
  settings: ProjectSettingsSchema.default({}),
});

export type ProjectSettings = z.infer<typeof ProjectSettingsSchema>;
export type Project = z.infer<typeof ProjectSchema>;
