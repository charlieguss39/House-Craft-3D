import { z } from 'zod';

export const LandscapeItemSchema = z.object({
  id: z.string().uuid(),
  type: z.enum(['lawn', 'path', 'driveway', 'water', 'fence', 'plant', 'bed', 'object']),
  geometry: z.any().optional(), // polygon points or polyline vertices
  position: z.tuple([z.number(), z.number(), z.number()]).default([0, 0, 0]),
  rotation: z.tuple([z.number(), z.number(), z.number()]).default([0, 0, 0]),
  scale: z.tuple([z.number(), z.number(), z.number()]).default([1, 1, 1]),
  params: z.record(z.any()).default({}),
});

export type LandscapeItem = z.infer<typeof LandscapeItemSchema>;
