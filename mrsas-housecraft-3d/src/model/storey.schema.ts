import { z } from 'zod';
import { WallSchema } from './wall.schema';
import { OpeningSchema } from './opening.schema';
import { RoomSchema } from './room.schema';
import { RoofSchema } from './roof.schema';

export const StoreySchema = z.object({
  id: z.string().uuid(),
  level: z.number().int(),
  name: z.string().default('Ground Floor'),
  height: z.number().default(2.7),
  elevation: z.number().default(0),
  walls: z.array(WallSchema).default([]),
  openings: z.array(OpeningSchema).default([]),
  rooms: z.array(RoomSchema).default([]),
  objects: z.array(z.any()).default([]),
  roof: RoofSchema.optional(),
});

export type Storey = z.infer<typeof StoreySchema>;
