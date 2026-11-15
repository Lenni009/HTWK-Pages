import { extractTokenData } from '../utils/token';

export default defineEventHandler(async (event) => {
  const [session, tokenData] = await Promise.all([getUserSession(event), extractTokenData(event)]);
  const userId = session?.user?.userId ?? tokenData?.userId;

  if (userId) {
    event.context.userId = userId;
  }
});
