import { z } from 'zod';

export const OpeningSchema = z.object({
  id: z.string().uuid(),
  wallId: z.string().uuid(),
  type: z.enum(['door', 'window']),
  subtype: z.enum([
    'door_single',
    'door_double',
    'door_sliding',
    'door_garage',
    'window_standard',
    'window_wide',
    'window_floor_to_ceiling',
  ]),
  offsetAlongWall: z.number(), // distance in meters from start
  width: z.number(),
  height: z.number(),
  sillHeight: z.number().default(0), // 0 for doors, typically 0.9 for windows
  flip: z.boolean().default(false),
  swingDirection: z.enum(['inward', 'outward', 'left', 'right']).default('inward'),
});

export type Opening = z.infer<typeof OpeningSchema>;
