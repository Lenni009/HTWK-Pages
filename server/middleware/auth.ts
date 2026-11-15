import { extractTokenData } from '../utils/token';
import { updateTokenLastUsed } from '../db/updates';

export default eventHandler(async (event) => {
  const route = getRequestURL(event).pathname;

  const isApiRoute = route.startsWith('/api/');
  const isUnprotectedRoute = ['public', 'auth', '_auth', '_nuxt_icon'].some((item) =>
    route.startsWith(`/api/${item}/`),
  );

  if (!isApiRoute || isUnprotectedRoute) return;

  const isTokenEnabledRoute = ['upload'].some((item) => route.endsWith(`/${item}`));
  const tokenData = await extractTokenData(event);

  if (tokenData) {
    await updateTokenLastUsed(tokenData.tokenId, tokenData.userId);

    if (isTokenEnabledRoute) return;
  }

  await requireUserSession(event);
});
