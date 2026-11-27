import { z } from 'zod';

export const WallSchema = z.object({
  id: z.string().uuid(),
  start: z.object({ x: z.number(), y: z.number() }),
  end: z.object({ x: z.number(), y: z.number() }),
  thickness: z.number().default(0.2), // in meters
  height: z.number().default(2.7),
  materialIn: z.string().default('plaster_white'),
  materialOut: z.string().default('brick_modern'),
});

export type Wall = z.infer<typeof WallSchema>;
