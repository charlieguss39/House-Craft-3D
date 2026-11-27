import { z } from 'zod';

export const RoofSchema = z.object({
  id: z.string().uuid(),
  storeyId: z.string().uuid(),
  style: z.enum(['gable', 'hip', 'flat', 'shed']),
  pitch: z.number().min(0).max(60).default(25), // degrees
  overhang: z.number().min(0).max(1.5).default(0.4), // meters
  material: z.string().default('roof_slate'),
  thickness: z.number().default(0.2),
});

export type Roof = z.infer<typeof RoofSchema>;
