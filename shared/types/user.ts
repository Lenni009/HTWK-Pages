import { z } from 'zod';

export const keycloakUserData = z.object({
  preferred_username: z.string().trim().nonempty(),
});
