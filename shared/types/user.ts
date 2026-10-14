import { z } from 'zod';

export const userPublicId = z.uuidv7();
export type UserPublicId = z.infer<typeof userPublicId>;

export const userNameObj = z.object({
  userName: z.string().trim().nonempty(),
  isNameChanged: z.boolean(),
});
export type UserNameObj = z.infer<typeof userNameObj>;

export const publicUserObj = userNameObj.partial().extend({
  userPublicId: userPublicId,
});
export type PublicUserObj = z.infer<typeof publicUserObj>;

export const keycloakUserData = z.object({
  preferred_username: z.string().trim().nonempty(),
});
export type KeycloakUserData = z.infer<typeof keycloakUserData>;

export type NameChangeStatusOverride = Record<string, number>;
