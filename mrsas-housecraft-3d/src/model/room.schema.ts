import { z } from 'zod';

export const RoomSchema = z.object({
  id: z.string().uuid(),
  wallLoop: z.array(z.string().uuid()),
  polygon: z.array(z.object({ x: z.number(), y: z.number() })),
  name: z.string().default('Room'),
  floorMaterial: z.string().default('oak_parquet'),
  ceilingHeight: z.number().default(2.7),
  area: z.number(), // in square meters (derived)
});

export type Room = z.infer<typeof RoomSchema>;
