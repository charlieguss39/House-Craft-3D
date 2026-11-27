import { z } from 'zod';

export const TerrainSchema = z.object({
  size: z.tuple([z.number(), z.number()]).default([60, 60]), // [width, depth] in meters
  resolution: z.number().default(128), // 128x128 grid
  heightmap: z.array(z.number()),
});

export type Terrain = z.infer<typeof TerrainSchema>;
