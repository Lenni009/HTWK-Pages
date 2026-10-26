import { z } from 'zod';

// string must only contain a-z and 0-9 and must have at least 1 character
const userNameRegex = /^[a-z0-9]+$/;
export const userIdSchema = z.object({ userId: z.string().nonempty().regex(userNameRegex) });
