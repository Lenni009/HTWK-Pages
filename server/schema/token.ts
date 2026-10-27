import { z } from 'zod';

export const apiTokenIdObjSchema = z.object({ tokenId: z.int().positive() });
