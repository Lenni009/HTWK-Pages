import { maxTokenNameLength } from '../variables/constraints';
import { z } from 'zod';

export const tokenRequest = z.object({
  tokenName: z.string().nonempty().max(maxTokenNameLength),
  expiresAt: z.int().positive().nullable(),
});
