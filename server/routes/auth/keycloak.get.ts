// import { keycloakUserData } from '#shared/types/user';
// import { storeUser } from '#server/db/inserts';

export default defineOAuthKeycloakEventHandler({
  async onSuccess(event, { user }) {
    //   const validatedUser = keycloakUserData.parse(user);
    //   const { name: userName, email } = validatedUser;
    //   const emailHash = await hashStringToBase64(email);
    //   const userSession = setUserSession(event, {
    //     // the id generator is open source, the email address is already in the token.
    //     // the userId is just the email address in a different format. So no security issue by including it here.
    //     user: { ...validatedUser, emailHash },
    //   });
    //   // store user data in DB
    //   const userStorePromise = storeUser(userName, emailHash);
    //   await Promise.all([userSession, userStorePromise]);
    //   return sendRedirect(event);
  },
});
