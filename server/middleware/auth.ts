import { extractTokenData } from '../utils/token';

export default eventHandler(async (event) => {
  const route = getRequestURL(event).pathname;

  const isApiRoute = route.startsWith('/api/');
  const isUnprotectedRoute = ['public', 'auth', '_auth', '_nuxt_icon'].some((item) =>
    route.startsWith(`/api/${item}/`),
  );

  if (!isApiRoute || isUnprotectedRoute) return;

  const isTokenEnabledRoute = ['upload'].some((item) => route.endsWith(`/${item}`));
  const tokenData = await extractTokenData(event);
  if (isTokenEnabledRoute && tokenData) return;

  await requireUserSession(event);
});
