import { z } from 'zod';

export const tokenRequest = z.object({
  tokenName: z.string().nonempty(),
  expiresAt: z.int().positive().nullable(),
});
