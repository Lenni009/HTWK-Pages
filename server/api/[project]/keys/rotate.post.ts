import { assembleToken, generateApiKey } from '#server/utils/token';
import { apiTokenIdObjSchema } from '#server/schema/token';
import { rotateToken } from '#server/db/updates';

export default defineEventHandler(async (event) => {
  const { tokenId } = await readValidatedBody(event, apiTokenIdObjSchema.parse);

  const { apiKey, keyHash } = await generateApiKey();
  await rotateToken(tokenId, keyHash);

  const apiToken = assembleToken(tokenId, apiKey);
  return { apiToken };
});
