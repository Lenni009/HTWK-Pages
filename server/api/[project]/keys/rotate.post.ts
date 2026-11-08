import { assembleToken, generateApiKey } from '#server/utils/token';
import { apiTokenIdObjSchema } from '#server/schema/token';
import { errors } from '#server/variables/errors';
import { projectNameSchemaObject } from '#shared/schema/project';
import { revokeToken } from '#server/db/updates';
import { storeToken } from '#server/db/inserts';

export default defineEventHandler(async (event) => {
  const { userId } = validateUserId(event.context);

  const [{ project: projectName }, { tokenId }] = await Promise.all([
    getValidatedRouterParams(event, projectNameSchemaObject.parse),
    readValidatedBody(event, apiTokenIdObjSchema.parse),
  ]);

  const [oldTokenData, { apiKey, keyHash }] = await Promise.all([
    revokeToken(tokenId, projectName, userId),
    generateApiKey(),
  ]);
  if (!oldTokenData) throw errors.notFound;

  const newTokenData = await storeToken(projectName, userId, oldTokenData.tokenName, oldTokenData.expiresAt, keyHash);
  if (!newTokenData) throw errors.internalServerError;

  const apiToken = assembleToken(newTokenData.tokenId, apiKey);
  return { apiToken };
});
