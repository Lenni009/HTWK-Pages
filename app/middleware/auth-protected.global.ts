import { authRoute } from '~/variables/auth';

export default defineNuxtRouteMiddleware((to) => {
  const { loggedIn: isLoggedIn } = useUserSession();
  if (!isLoggedIn.value && to.path !== authRoute) {
    return navigateTo(authRoute);
  }
});
