import { keycloakUserData } from '#shared/schema/user';
import { storeUser } from '#server/db/inserts';

export default defineOAuthKeycloakEventHandler({
  async onSuccess(event, { user }) {
    const validatedUser = keycloakUserData.parse(user);
    const { preferred_username: userId } = validatedUser;
    const userSession = setUserSession(event, {
      // this data belongs to the user, so no security issues here
      user: { userId },
    });
    // store user data in DB
    const userStorePromise = storeUser(userId);
    await Promise.all([userSession, userStorePromise]);
    return sendRedirect(event, '/');
  },
});
